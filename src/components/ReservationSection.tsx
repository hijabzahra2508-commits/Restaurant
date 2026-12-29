import { useEffect, useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';

interface BookingRecord {
  date: string;
  time: string;
  guests: string;
  confirmedAt: string;
}

const STORAGE_KEY = 'foodzero_latest_reservation';
const TIME_SLOTS = ['12:00 pm', '1:30 pm', '5:30 pm', '6:00 pm', '7:00 pm', '8:00 pm', '8:30 pm'];
const GUEST_OPTIONS = ['1 Person', '2 Persons', '3 Persons', '4 Persons', '6 Persons', '8 Persons'];

function getDefaultDate() {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date.toISOString().split('T')[0];
}

export function ReservationSection() {
  const [date, setDate] = useState(getDefaultDate);
  const [time, setTime] = useState('6:00 pm');
  const [guests, setGuests] = useState('2 Persons');
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState<BookingRecord | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as BookingRecord;
        if (parsed?.date && parsed?.time && parsed?.guests) {
          setDate(parsed.date);
          setTime(parsed.time);
          setGuests(parsed.guests);
        }
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!date) {
      setError('Please select a preferred dining date.');
      return;
    }

    setError('');
    const record: BookingRecord = {
      date,
      time,
      guests,
      confirmedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    setConfirmation(record);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage access errors
    }
  };

  return (
    <section id="reservation" className="bg-[#EDF1E5] py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-6 md:px-10 text-center">
        <h2 className="font-serif text-4xl md:text-6xl font-medium tracking-[-0.01em] text-[#24251D]">
          Make a Reservation
        </h2>
        <p className="mt-3 text-sm md:text-[15px] text-[#55594D]">
          Get in touch with restaurant
        </p>

        {confirmation ? (
          <div className="mx-auto mt-12 max-w-xl border border-[#263600]/25 bg-[#F8F7F0] px-8 py-10 text-center">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#263600] text-[#FFFFFF]">
              <Check className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-5 font-serif text-2xl font-medium text-[#24251D]">
              Table Request Confirmed
            </h3>
            <p className="mt-2.5 text-sm md:text-[15px] text-[#55594D] leading-relaxed">
              We have held a table for{' '}
              <span className="font-medium text-[#24251D]">{confirmation.guests}</span> on{' '}
              <span className="font-medium text-[#24251D] tabular-nums">{confirmation.date}</span>{' '}
              at{' '}
              <span className="font-medium text-[#24251D] tabular-nums">{confirmation.time}</span>.
            </p>
            <button
              type="button"
              onClick={() => setConfirmation(null)}
              className="mt-7 inline-flex items-center justify-center border border-[#263600] px-6 py-2.5 text-xs font-medium tracking-wide text-[#263600] hover:bg-[#263600] hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              Modify Reservation
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-12 md:mt-14">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-left">
              <div className="flex flex-col">
                <label htmlFor="res-guests" className="sr-only">
                  Number of Guests
                </label>
                <select
                  id="res-guests"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="h-14 w-full border border-[#24251D]/55 bg-transparent px-5 text-sm text-[#24251D] focus:border-[#263600] focus:outline-none transition-colors cursor-pointer"
                >
                  {GUEST_OPTIONS.map((option) => (
                    <option key={option} value={option} className="bg-[#FFFFFF] text-[#24251D]">
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col">
                <label htmlFor="res-date" className="sr-only">
                  Date
                </label>
                <input
                  id="res-date"
                  type="date"
                  value={date}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => {
                    setDate(e.target.value);
                    if (error) setError('');
                  }}
                  className="h-14 w-full border border-[#24251D]/55 bg-transparent px-5 text-sm text-[#24251D] tabular-nums focus:border-[#263600] focus:outline-none transition-colors"
                />
              </div>

              <div className="flex flex-col">
                <label htmlFor="res-time" className="sr-only">
                  Time
                </label>
                <select
                  id="res-time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="h-14 w-full border border-[#24251D]/55 bg-transparent px-5 text-sm text-[#24251D] tabular-nums focus:border-[#263600] focus:outline-none transition-colors cursor-pointer"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot} className="bg-[#FFFFFF] text-[#24251D]">
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {error && (
              <p role="alert" className="mt-4 text-sm text-[#7A271A]">
                {error}
              </p>
            )}

            <div className="mt-10 md:mt-12">
              <button
                type="submit"
                className="inline-flex min-w-[200px] items-center justify-center bg-[#263600] px-10 py-3.5 text-sm font-medium text-[#FFFFFF] hover:bg-[#354B00] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#263600]"
              >
                Book Now
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
