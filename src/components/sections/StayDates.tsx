import { ChevronLeft, ChevronRight, CalendarDays } from 'lucide-react';
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

/** A calendar day as "2026-12-27", read with no time zone. */
type Iso = string;

interface StayDatesProps {
  id: string;
  checkIn: Iso;
  checkOut: Iso;
  /** The first day a guest may arrive (today). */
  min: Iso;
  onChange: (checkIn: Iso, checkOut: Iso) => void;
  invalid: { checkIn: boolean; checkOut: boolean };
  describedBy?: string;
}

const SHEET = '(max-width: 47.99rem)';
const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const monthName = new Intl.DateTimeFormat('en-IN', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const shortDay = new Intl.DateTimeFormat('en-IN', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });
const longDay = new Intl.DateTimeFormat('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const toDate = (iso: Iso) => new Date(`${iso}T00:00:00Z`);
const toIso = (date: Date) => date.toISOString().slice(0, 10);
const addDays = (iso: Iso, days: number) => {
  const date = toDate(iso);
  date.setUTCDate(date.getUTCDate() + days);
  return toIso(date);
};
/** The first of the month, `months` after the month `iso` falls in. */
const monthStart = (iso: Iso, months = 0) => {
  const date = toDate(iso);
  return toIso(new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + months, 1)));
};
const nightsBetween = (from: Iso, to: Iso) => Math.round((toDate(to).getTime() - toDate(from).getTime()) / 86_400_000);

/** The days of a month, with blanks before the 1st so it lands on its weekday. */
function monthDays(first: Iso): (Iso | null)[] {
  const start = toDate(first);
  const count = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + 1, 0)).getUTCDate();
  const blanks: null[] = Array.from({ length: start.getUTCDay() }, () => null);
  return [...blanks, ...Array.from({ length: count }, (_, day) => addDays(first, day))];
}

/**
 * Check in and check out on one calendar: the first tap picks the day the
 * guest arrives, the second the day they leave, with the nights between shown
 * as a band. Two months side by side on wider screens, one in a sheet from the
 * bottom on phones. Arrow keys move between days.
 */
export function StayDates({ id, checkIn, checkOut, min, onChange, invalid, describedBy }: StayDatesProps) {
  const [open, setOpen] = useState(false);
  /** On phones the calendar is a sheet, drawn on the page body so no animated parent can move it. */
  const [sheet, setSheet] = useState(false);
  const [shownMonth, setShownMonth] = useState(() => monthStart(checkIn || min));
  const [hovered, setHovered] = useState<Iso | null>(null);
  /** The day that takes keyboard focus inside the calendar. */
  const [active, setActive] = useState<Iso>(checkIn || min);
  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  const picking: 'checkIn' | 'checkOut' = checkIn && !checkOut ? 'checkOut' : 'checkIn';
  /** Which end the next tap sets, marked on the button; none once both are chosen. */
  const marked = !open || (checkIn && checkOut) ? null : picking;
  const nights = checkIn && checkOut ? nightsBetween(checkIn, checkOut) : 0;
  const rangeEnd = checkOut || (checkIn && hovered && hovered > checkIn ? hovered : '');

  const close = (refocus = true) => {
    setOpen(false);
    setHovered(null);
    if (refocus) trigger.current?.focus();
  };

  // Close on a click outside, or on Escape.
  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!root.current?.contains(target) && !panel.current?.contains(target)) close(false);
    };
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // On open, focus goes to the calendar; after that, arrow keys carry it from day to day.
  useEffect(() => {
    if (open) panel.current?.focus({ preventScroll: true });
  }, [open]);
  useEffect(() => {
    if (!open || !grid.current?.contains(document.activeElement)) return;
    grid.current.querySelector<HTMLButtonElement>(`[data-day="${active}"]`)?.focus({ preventScroll: true });
  }, [active, open, shownMonth]);

  const show = () => {
    const start = checkIn || min;
    setShownMonth(monthStart(start));
    setActive(checkOut && picking === 'checkIn' ? checkIn : start);
    setSheet(window.matchMedia(SHEET).matches);
    setOpen(true);
  };

  const pick = (day: Iso) => {
    if (picking === 'checkOut' && day > checkIn) {
      onChange(checkIn, day);
      return;
    }
    onChange(day, '');
  };

  const move = (event: KeyboardEvent<HTMLDivElement>) => {
    const steps: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    const step = steps[event.key];
    if (step === undefined) return;
    event.preventDefault();
    const next = addDays(active, step);
    if (next < min) return;
    setActive(next);
    if (next < shownMonth) setShownMonth(monthStart(next));
    else if (next >= monthStart(shownMonth, 2)) setShownMonth(monthStart(next, -1));
  };

  const wrap = (node: ReactNode) => (sheet ? createPortal(<div className="stay stay--sheet">{node}</div>, document.body) : node);
  const atFirstMonth = shownMonth <= monthStart(min);
  const label = (iso: Iso, fallback: string) => (iso ? shortDay.format(toDate(iso)) : fallback);

  const month = (first: Iso, extra = '') => (
    <div className={`stay-cal__month ${extra}`} key={first}>
      <p className="stay-cal__title" aria-live="polite">
        {monthName.format(toDate(first))}
      </p>
      <div className="stay-cal__grid" role="grid" aria-label={monthName.format(toDate(first))}>
        {WEEKDAYS.map((day) => (
          <span key={day} className="stay-cal__weekday" aria-hidden="true">
            {day}
          </span>
        ))}
        {monthDays(first).map((day, index) => {
          if (!day) return <span key={`blank-${index}`} />;
          const past = day < min;
          const start = day === checkIn;
          const end = day === rangeEnd;
          const between = Boolean(checkIn && rangeEnd && day > checkIn && day < rangeEnd);
          const classes = ['stay-cal__day'];
          if (start) classes.push('is-start');
          if (end) classes.push('is-end');
          if (between) classes.push('is-between');
          if (start && rangeEnd) classes.push('has-range');
          if (day === min) classes.push('is-today');
          return (
            <button
              key={day}
              type="button"
              data-day={day}
              className={classes.join(' ')}
              disabled={past}
              tabIndex={day === active ? 0 : -1}
              aria-pressed={start || day === checkOut}
              aria-label={`${longDay.format(toDate(day))}${start ? ', check in' : ''}${day === checkOut ? ', check out' : ''}`}
              onClick={() => {
                setActive(day);
                pick(day);
              }}
              onPointerEnter={() => setHovered(day)}
            >
              {toDate(day).getUTCDate()}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="stay" ref={root}>
      <button
        ref={trigger}
        id={id}
        type="button"
        className="stay__trigger"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-invalid={invalid.checkIn || invalid.checkOut}
        aria-describedby={describedBy}
        onClick={() => (open ? close() : show())}
      >
        <span className={`stay__end ${marked === 'checkIn' ? 'is-picking' : ''}`} aria-invalid={invalid.checkIn}>
          <span className="stay__label">Check in</span>
          <span className={checkIn ? 'stay__value' : 'stay__value is-empty'}>{label(checkIn, 'Add date')}</span>
        </span>
        <span className={`stay__end ${marked === 'checkOut' ? 'is-picking' : ''}`} aria-invalid={invalid.checkOut}>
          <span className="stay__label">Check out</span>
          <span className={checkOut ? 'stay__value' : 'stay__value is-empty'}>{label(checkOut, 'Add date')}</span>
        </span>
        <CalendarDays className="stay__icon" size={20} strokeWidth={1.5} aria-hidden="true" />
      </button>

      {open && wrap(
        <>
          <div className="stay__scrim" aria-hidden="true" onClick={() => close(false)} />
          <div className="stay-cal" role="dialog" aria-label="Choose your dates" ref={panel} tabIndex={-1}>
            <div className="stay-cal__head">
              <p className="stay-cal__prompt">{picking === 'checkOut' ? 'When do you leave?' : nights > 0 ? 'Your stay' : 'When do you arrive?'}</p>
              <div className="stay-cal__nav">
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Previous month"
                  disabled={atFirstMonth}
                  onClick={() => setShownMonth(monthStart(shownMonth, -1))}
                >
                  <ChevronLeft size={18} strokeWidth={1.5} aria-hidden="true" />
                </button>
                <button type="button" className="icon-btn" aria-label="Next month" onClick={() => setShownMonth(monthStart(shownMonth, 1))}>
                  <ChevronRight size={18} strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="stay-cal__months" ref={grid} onKeyDown={move} onPointerLeave={() => setHovered(null)}>
              {month(shownMonth)}
              {month(monthStart(shownMonth, 1), 'stay-cal__month--second')}
            </div>
            <div className="stay-cal__foot">
              <p className="stay-cal__summary">
                {nights > 0 ? (
                  <>
                    <strong>
                      {nights} {nights === 1 ? 'night' : 'nights'}
                    </strong>{' '}
                    {label(checkIn, '')} to {label(checkOut, '')}
                  </>
                ) : checkIn ? (
                  'Now the day you leave'
                ) : (
                  'Pick the day you arrive'
                )}
              </p>
              <div className="stay-cal__actions">
                {checkIn && (
                  <button type="button" className="link stay-cal__clear" onClick={() => onChange('', '')}>
                    Clear
                  </button>
                )}
                <button type="button" className="btn btn--compact" onClick={() => close()}>
                  Done
                </button>
              </div>
            </div>
          </div>
        </>,
      )}
    </div>
  );
}
