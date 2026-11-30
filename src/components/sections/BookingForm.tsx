import { App, DatePicker, Form, Input, InputNumber, Select } from 'antd';
import dayjs, { type Dayjs } from 'dayjs';
import { useState } from 'react';
import { mainContact, siteConfig } from '@/config/site';
import { useRooms, useSubmitBooking } from '@/hooks/useContent';

interface BookingFormProps {
  /** Room id from the page address (?room=hill-view-suite). */
  initialRoom?: string | null;
}

interface FormValues {
  name: string;
  phone: string;
  room: string;
  guests: number;
  checkIn: Dayjs;
  checkOut: Dayjs;
  message?: string;
}

type Status = { tone: 'neutral' | 'error'; text: string; href?: string } | null;

const ANY_ROOM = 'any';
const SHOWN = 'D MMM YYYY';

/**
 * The booking enquiry, on Ant Design's Form. Where it goes is decided in
 * src/lib/api/booking.ts. It never claims a message was sent unless an endpoint
 * accepted it: with WhatsApp it says the guest still has to press send.
 */
export function BookingForm({ initialRoom }: BookingFormProps) {
  const [form] = Form.useForm<FormValues>();
  const checkIn = Form.useWatch('checkIn', form);
  const { notification } = App.useApp();
  const { data: rooms } = useRooms();
  const submit = useSubmitBooking();
  const [status, setStatus] = useState<Status>(null);

  const options = [
    ...(rooms ?? []).map((room) => ({ value: room.id, label: room.name })),
    { value: ANY_ROOM, label: 'Not sure yet' },
  ];
  const preselected = options.some((option) => option.value === initialRoom) ? initialRoom : ANY_ROOM;

  const onFinish = (values: FormValues) => {
    setStatus(null);
    submit.mutate(
      {
        name: values.name.trim(),
        phone: values.phone.trim(),
        room: options.find((option) => option.value === values.room)?.label ?? 'Not sure yet',
        guests: values.guests,
        checkIn: values.checkIn.format(SHOWN),
        checkOut: values.checkOut.format(SHOWN),
        message: values.message?.trim() || undefined,
      },
      {
        onSuccess: (result) => {
          if (result.channel === 'api') {
            form.resetFields();
            setStatus({ tone: 'neutral', text: 'Your enquiry is in. We will call or message you.' });
            notification.success({ message: 'Your enquiry is in', description: 'We will call or message you.' });
            return;
          }
          if (result.href) window.open(result.href, '_blank', 'noopener');
          setStatus({
            tone: 'neutral',
            text: `WhatsApp opens with your enquiry written to ${mainContact.name}. Press send there to deliver it.`,
            href: result.href,
          });
        },
        onError: (error) => {
          setStatus({
            tone: 'error',
            text: `The enquiry was not sent. ${error.message} Your entries are still here, or call ${mainContact.phone}.`,
          });
        },
      },
    );
  };

  return (
    <Form<FormValues>
      form={form}
      name="booking"
      layout="vertical"
      size="large"
      requiredMark="optional"
      initialValues={{ guests: 2, room: preselected }}
      onFinish={onFinish}
      scrollToFirstError={{ behavior: 'smooth', block: 'center', focus: true }}
      disabled={submit.isPending}
      noValidate
    >
      <div className="grid grid-cols-1 gap-x-col sm:grid-cols-2">
        <Form.Item name="name" label="Name" rules={[{ required: true, whitespace: true, message: 'Write your name.' }]}>
          <Input autoComplete="name" maxLength={120} />
        </Form.Item>
        <Form.Item
          name="phone"
          label="Phone"
          rules={[
            { required: true, message: 'Write the number we should reply to.' },
            { pattern: /^[+()\d\s.-]{7,20}$/, message: 'Use digits, spaces and + only.' },
          ]}
        >
          <Input type="tel" inputMode="tel" autoComplete="tel" maxLength={20} />
        </Form.Item>
        <Form.Item name="checkIn" label="Check in" rules={[{ required: true, message: 'Choose the day you arrive.' }]}>
          <DatePicker format={SHOWN} inputReadOnly disabledDate={(day) => day.isBefore(dayjs().startOf('day'))} />
        </Form.Item>
        <Form.Item
          name="checkOut"
          label="Check out"
          dependencies={['checkIn']}
          rules={[
            { required: true, message: 'Choose the day you leave.' },
            ({ getFieldValue }) => ({
              validator: (_, value?: Dayjs) => {
                const arrival = getFieldValue('checkIn') as Dayjs | undefined;
                return !value || !arrival || value.isAfter(arrival, 'day')
                  ? Promise.resolve()
                  : Promise.reject(new Error('Choose a day after you arrive.'));
              },
            }),
          ]}
        >
          <DatePicker
            format={SHOWN}
            inputReadOnly
            defaultPickerValue={checkIn?.add(1, 'day')}
            disabledDate={(day) => !day.isAfter(checkIn ?? dayjs().startOf('day'), 'day')}
          />
        </Form.Item>
        <Form.Item name="room" label="Room" rules={[{ required: true, message: 'Choose a room.' }]}>
          <Select options={options} aria-label="Room" />
        </Form.Item>
        <Form.Item name="guests" label="Guests" rules={[{ required: true, message: 'How many guests?' }]}>
          <InputNumber min={1} max={60} precision={0} />
        </Form.Item>
      </div>
      <Form.Item name="message" label="Anything we should know">
        <Input.TextArea rows={4} maxLength={1000} placeholder="Veg or chicken thali, arrival time, an occasion" />
      </Form.Item>

      <div className="mt-lg flex flex-col items-start gap-md">
        <button type="submit" className="btn" disabled={submit.isPending} aria-busy={submit.isPending}>
          {submit.isPending ? 'Sending…' : 'Send the enquiry'}
        </button>
        <p className={`min-h-[1lh] text-sm ${status?.tone === 'error' ? 'text-error' : 'text-ink-2'}`} role="status" aria-live="polite">
          {status?.text}{' '}
          {status?.href ? (
            <a className="link" href={status.href} target="_blank" rel="noreferrer">
              Open WhatsApp again
            </a>
          ) : null}
        </p>
        <p className="label">Prefer email? Write to {siteConfig.email}.</p>
      </div>
    </Form>
  );
}
