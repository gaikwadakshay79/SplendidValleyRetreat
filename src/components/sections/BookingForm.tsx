import { useId, useState, type FormEvent, type ReactElement, type SyntheticEvent } from 'react';
import { Link } from 'react-router-dom';
import { mainContact, siteConfig } from '@/config/site';
import { useRooms, useSubmitBooking } from '@/hooks/useContent';
import { bookingWhatsApp } from '@/lib/api/booking';
import { capacity } from '@/lib/rooms';
import type { BookingPayload } from '@/types';

interface BookingFormProps {
  /** Room id from the page address (?room=cottage). */
  initialRoom?: string | null;
}

type Field = 'name' | 'phone' | 'checkIn' | 'checkOut' | 'room' | 'guests' | 'email';
type Errors = Partial<Record<Field, string>>;
type Status = { tone: 'neutral' | 'error'; text: string; link?: { href: string; label: string } } | null;

const ANY_ROOM = 'any';
const shown = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
/** "2026-12-12" as "12 Dec 2026", read as a calendar day with no time zone. */
const showDate = (iso: string) => shown.format(new Date(`${iso}T00:00:00Z`));

/** Today, or a day after it, as the browser's date field writes it. */
function isoDay(offset = 0): string {
  const day = new Date();
  day.setDate(day.getDate() + offset);
  return `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, '0')}-${String(day.getDate()).padStart(2, '0')}`;
}
const nextDay = (iso: string) => {
  const day = new Date(`${iso}T00:00:00Z`);
  day.setUTCDate(day.getUTCDate() + 1);
  return day.toISOString().slice(0, 10);
};

/**
 * The booking enquiry, on the browser's own fields: native date pickers on
 * phones, no form library to download. Where it goes is decided in
 * src/lib/api/booking.ts. It never claims an enquiry was sent unless a service
 * accepted it, and WhatsApp stays open to the guest either way.
 */
export function BookingForm({ initialRoom }: BookingFormProps) {
  const id = useId();
  const { data: rooms } = useRooms();
  const submit = useSubmitBooking();
  const [status, setStatus] = useState<Status>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [checkIn, setCheckIn] = useState('');
  /** After the first send, every change re-checks the form so fixed fields clear at once. */
  const [tried, setTried] = useState(false);

  const bookable = rooms ?? [];
  const preselected = bookable.some((room) => room.id === initialRoom) ? (initialRoom as string) : ANY_ROOM;

  function validate(data: FormData): Errors {
    const value = (field: string) => String(data.get(field) ?? '').trim();
    const found: Errors = {};
    if (!value('name')) found.name = 'Write your name.';
    if (!value('phone')) found.phone = 'Write the number we should reply to.';
    else if (!/^[+()\d\s.-]+$/.test(value('phone'))) found.phone = 'Use digits, spaces and + only.';
    else if (value('phone').replace(/\D/g, '').length < 10) found.phone = 'That number looks short. Write all 10 digits.';
    else if (value('phone').replace(/\D/g, '').length > 15) found.phone = 'That number has too many digits.';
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
    if (value('email') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value('email'))) {
      found.email = 'That address looks incomplete. Write it as name@example.com.';
    }
    return found;
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const found = validate(data);
    setErrors(found);
    setTried(true);
    setStatus(null);
    const first = Object.keys(found)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    const sent = 'Your enquiry is in. We will call or message you.';
    const reset = () => {
      form.reset();
      setCheckIn('');
      setTried(false);
    };
    if (data.get('botcheck')) {
      reset();
      setStatus({ tone: 'neutral', text: sent });
      return;
    }
    const value = (field: string) => String(data.get(field) ?? '').trim();
    const payload: BookingPayload = {
      name: value('name'),
      phone: value('phone'),
      email: value('email') || undefined,
      room: bookable.find((room) => room.id === value('room'))?.name ?? 'Not sure yet',
      guests: Number(value('guests')),
      checkIn: showDate(value('checkIn')),
      checkOut: showDate(value('checkOut')),
      message: value('message') || undefined,
    };
    const href = bookingWhatsApp(payload);

    submit.mutate(payload, {
      onSuccess: (result) => {
        if (result.channel === 'sent') {
          reset();
          setStatus({ tone: 'neutral', text: sent, link: { href, label: 'Message us on WhatsApp too' } });
          return;
        }
        window.open(href, '_blank', 'noopener');
        setStatus({
          tone: 'neutral',
          text: 'WhatsApp opens with your enquiry written to us. Press send there to deliver it.',
          link: { href, label: 'Open WhatsApp again' },
        });
      },
      onError: (error) => {
        setStatus({
          tone: 'error',
          text: `The enquiry was not sent. ${error.message} Your entries are still here. Try again, call ${mainContact.phone}, or`,
          link: { href, label: 'send it on WhatsApp' },
        });
      },
    });
  };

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
  const field = (name: Field, label: string, control: (props: { id: string; 'aria-invalid': boolean; 'aria-describedby'?: string }) => ReactElement, optional = false) => {
    const fieldId = `${id}-${name}`;
    const errorId = `${fieldId}-error`;
    return (
      <div className="field">
        <label htmlFor={fieldId}>
          {label}
          {optional ? <span className="field__optional"> (optional)</span> : null}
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
      name="booking"
      onSubmit={onSubmit}
      onChange={(event) => recheck(event, false)}
      onBlur={(event) => recheck(event, true)}
      noValidate
      aria-busy={submit.isPending}
    >
      <fieldset disabled={submit.isPending} className="contents">
        <div className="grid grid-cols-1 gap-x-col sm:grid-cols-2">
          {field('name', 'Name', (props) => (
            <input {...props} className="input" name="name" autoComplete="name" maxLength={120} required />
          ))}
          {field('phone', 'Phone', (props) => (
            <input {...props} className="input" name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={20} required />
          ))}
          {field('checkIn', 'Check in', (props) => (
            <input
              {...props}
              className="input"
              name="checkIn"
              type="date"
              min={isoDay()}
              required
              onChange={(event) => setCheckIn(event.target.value)}
            />
          ))}
          {field('checkOut', 'Check out', (props) => (
            <input {...props} className="input" name="checkOut" type="date" min={checkIn ? nextDay(checkIn) : isoDay(1)} required />
          ))}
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
        {field(
          'email',
          'Email',
          (props) => <input {...props} className="input" name="email" type="email" inputMode="email" autoComplete="email" maxLength={160} />,
          true,
        )}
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

        <input type="checkbox" name="botcheck" className="visually-hidden" tabIndex={-1} aria-hidden="true" />
      </fieldset>

      <div className="mt-lg flex flex-col items-start gap-md">
        <button type="submit" className="btn" disabled={submit.isPending} aria-busy={submit.isPending}>
          {submit.isPending ? 'Sending…' : 'Send the enquiry'}
        </button>
        <p className={`min-h-[1lh] text-sm ${status?.tone === 'error' ? 'text-error' : 'text-ink-2'}`} role="status" aria-live="polite">
          {status?.text}{' '}
          {status?.link ? (
            <a className="link" href={status.link.href} target="_blank" rel="noreferrer">
              {status.link.label}
            </a>
          ) : null}
        </p>
        <p className="text-sm text-ink-2">
          We use these details only to reply about your stay, and never share them. See our{' '}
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
