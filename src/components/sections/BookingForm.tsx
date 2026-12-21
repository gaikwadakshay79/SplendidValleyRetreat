import { useEffect, useId, useRef, useState, type FormEvent, type ReactElement, type SyntheticEvent } from 'react';
import { Link } from 'react-router-dom';
import { WhatsAppIcon } from '@/components/brand/BrandIcons';
import { StayDates } from '@/components/sections/StayDates';
import { siteConfig } from '@/config/site';
import { useRooms } from '@/hooks/useContent';
import { bookingWhatsApp, copyToDesk, isPhone } from '@/lib/booking';
import { capacity } from '@/lib/rooms';
import type { BookingPayload } from '@/types';

interface BookingFormProps {
  /** Room id from the page address (?room=cottage). */
  initialRoom?: string | null;
}

type Field = 'name' | 'phone' | 'checkIn' | 'checkOut' | 'room' | 'guests';
type Errors = Partial<Record<Field, string>>;

const ANY_ROOM = 'any';
const shown = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
/** "2026-12-12" as "12 Dec 2026", read as a calendar day with no time zone. */
const showDate = (iso: string) => shown.format(new Date(`${iso}T00:00:00Z`));

/** Today on the guest's clock, as "2026-12-21". */
function isoDay(): string {
  const day = new Date();
  return `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, '0')}-${String(day.getDate()).padStart(2, '0')}`;
}

/**
 * The booking enquiry: the browser's own fields, and one calendar for the
 * stay's dates (StayDates). It opens WhatsApp with the enquiry written out, and sends a copy to
 * the booking desk (src/lib/booking.ts). The WhatsApp message itself goes only
 * when the guest presses send there, so the form never claims it was sent.
 */
export function BookingForm({ initialRoom }: BookingFormProps) {
  const id = useId();
  const { data: rooms } = useRooms();
  /** The WhatsApp link last opened, offered again in case the browser blocked it. */
  const [opened, setOpened] = useState<string | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  /** After the first send, every change re-checks the form so fixed fields clear at once. */
  const [tried, setTried] = useState(false);

  const bookable = rooms ?? [];
  const preselected = bookable.some((room) => room.id === initialRoom) ? (initialRoom as string) : ANY_ROOM;

  function validate(data: FormData): Errors {
    const value = (field: string) => String(data.get(field) ?? '').trim();
    const found: Errors = {};
    if (!value('name')) found.name = 'Write your name.';
    if (!isPhone(value('phone'))) found.phone = 'Write your 10-digit mobile number, or start with + and the country code.';
    if (!value('checkIn')) found.checkIn = 'Choose the day you arrive.';
    else if (value('checkIn') < isoDay()) found.checkIn = 'Choose today or a later day.';
    if (!value('checkOut')) found.checkOut = 'Choose the day you leave.';
    else if (value('checkIn') && value('checkOut') <= value('checkIn')) found.checkOut = 'Choose a day after you arrive.';
    const guests = Number(value('guests'));
    const room = bookable.find((item) => item.id === value('room'));
    if (!Number.isInteger(guests) || guests < 1) found.guests = 'How many guests?';
    else if (room && guests > capacity(room)) {
      found.guests = `The ${room.name.toLowerCase()}s take up to ${capacity(room)} guests together. For more, choose “Not sure yet”.`;
    } else if (guests > 60) found.guests = 'For more than 60 guests, call us.';
    return found;
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const found = validate(data);
    setErrors(found);
    setTried(true);
    setOpened(null);
    const first = Object.keys(found)[0];
    if (first) {
      // The dates live in hidden fields; their calendar button takes the focus.
      const dates = first === 'checkIn' || first === 'checkOut';
      form.querySelector<HTMLElement>(dates ? `#${CSS.escape(`${id}-dates`)}` : `[name="${first}"]`)?.focus();
      return;
    }

    const value = (field: string) => String(data.get(field) ?? '').trim();
    const payload: BookingPayload = {
      name: value('name'),
      phone: value('phone'),
      room: bookable.find((room) => room.id === value('room'))?.name ?? 'Not sure yet',
      guests: Number(value('guests')),
      checkIn: showDate(value('checkIn')),
      checkOut: showDate(value('checkOut')),
      message: value('message') || undefined,
    };
    copyToDesk(payload, value('checkIn'), value('checkOut'));
    const href = bookingWhatsApp(payload);
    // A phone hands the link to the WhatsApp app; iPhones left a blank tab behind when it opened in a new one.
    if (window.matchMedia('(pointer: coarse)').matches) window.location.assign(href);
    else window.open(href, '_blank', 'noopener');
    setOpened(href);
  };

  // The calendar sets the dates without a change event, so re-check them here.
  useEffect(() => {
    const form = formRef.current;
    if (!form || (!checkIn && !checkOut)) return;
    const found = validate(new FormData(form));
    setErrors((current) =>
      tried ? found : { ...current, checkIn: current.checkIn && found.checkIn, checkOut: current.checkOut && found.checkOut },
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checkIn, checkOut]);

  /**
   * Before the first send, a field is checked when the guest leaves it with
   * something written; after it, the whole form is re-checked on every change.
   */
  const recheck = (event: SyntheticEvent<HTMLFormElement>, leaving: boolean) => {
    const target = event.target as HTMLInputElement;
    const name = target.name as Field;
    const found = validate(new FormData(event.currentTarget));
    if (tried) {
      setErrors(found);
      return;
    }
    if (!leaving && !errors[name]) return;
    if (leaving && !target.value?.trim()) return;
    setErrors((current) => ({ ...current, [name]: found[name] }));
  };

  /** Label, field and its message, wired together for screen readers. */
  const field = (name: Field, label: string, control: (props: { id: string; 'aria-invalid': boolean; 'aria-describedby'?: string }) => ReactElement) => {
    const fieldId = `${id}-${name}`;
    const errorId = `${fieldId}-error`;
    return (
      <div className="field">
        <label htmlFor={fieldId}>
          {label}
        </label>
        {control({ id: fieldId, 'aria-invalid': Boolean(errors[name]), 'aria-describedby': errors[name] ? errorId : undefined })}
        <p id={errorId} className="field__error">
          {errors[name]}
        </p>
      </div>
    );
  };

  return (
    <form
      ref={formRef}
      name="booking"
      onSubmit={onSubmit}
      onChange={(event) => recheck(event, false)}
      onBlur={(event) => recheck(event, true)}
      noValidate
    >
      {field('name', 'Name', (props) => (
        <input {...props} className="input" name="name" autoComplete="name" maxLength={120} required />
      ))}
      {field('phone', 'WhatsApp number', (props) => (
        <input {...props} className="input" name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={20} required />
      ))}
      <div className="grid grid-cols-1 gap-x-col sm:grid-cols-2">
        <div className="field sm:col-span-2">
          <label htmlFor={`${id}-dates`}>Dates</label>
          <StayDates
            id={`${id}-dates`}
            checkIn={checkIn}
            checkOut={checkOut}
            min={isoDay()}
            invalid={{ checkIn: Boolean(errors.checkIn), checkOut: Boolean(errors.checkOut) }}
            describedBy={errors.checkIn || errors.checkOut ? `${id}-dates-error` : undefined}
            onChange={(arrive, leave) => {
              setCheckIn(arrive);
              setCheckOut(leave);
            }}
          />
          <input type="hidden" name="checkIn" value={checkIn} />
          <input type="hidden" name="checkOut" value={checkOut} />
          <p id={`${id}-dates-error`} className="field__error">
            {errors.checkIn ?? errors.checkOut}
          </p>
        </div>
        {field('room', 'Room', (props) => (
          <select {...props} className="input" name="room" defaultValue={preselected} key={preselected}>
            {bookable.map((room) => (
              <option key={room.id} value={room.id}>
                {room.comingSoon ? `${room.name} (opening soon)` : room.name}
              </option>
            ))}
            <option value={ANY_ROOM}>Not sure yet</option>
          </select>
        ))}
        {field('guests', 'Guests', (props) => (
          <input {...props} className="input" name="guests" type="number" inputMode="numeric" min={1} max={60} step={1} defaultValue={2} required />
        ))}
      </div>
      <div className="field">
        <label htmlFor={`${id}-message`}>
          Anything we should know<span className="field__optional"> (optional)</span>
        </label>
        <textarea
          id={`${id}-message`}
          className="input"
          name="message"
          rows={4}
          maxLength={1000}
          placeholder="Veg or chicken thali, arrival time, a pet, an occasion"
        />
      </div>

      <div className="mt-lg flex flex-col items-start gap-md">
        <button type="submit" className="btn">
          <WhatsAppIcon size={18} />
          Send on WhatsApp
        </button>
        <p className="min-h-[1lh] text-sm text-ink-2" role="status" aria-live="polite">
          {opened ? (
            <>
              WhatsApp opens with your enquiry written to us. Press send there to start the chat.{' '}
              <a className="link" href={opened} target="_blank" rel="noreferrer">
                Open WhatsApp again
              </a>
            </>
          ) : null}
        </p>
        <p className="text-sm text-ink-2">
          The button also sends a copy to our booking desk. We use your details only to reply about your stay. See our{' '}
          <Link to="/terms" className="link">
            booking terms
          </Link>{' '}
          and{' '}
          <Link to="/privacy" className="link">
            privacy policy
          </Link>
          .
        </p>
        {siteConfig.email && (
          <p className="label">
            Prefer email? Write to{' '}
            <a className="link" href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
