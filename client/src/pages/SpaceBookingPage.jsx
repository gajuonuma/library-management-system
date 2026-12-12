
import { useCallback, useEffect, useMemo, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function startOfWeek(date) {
  const result = new Date(date);
  result.setHours(0, 0, 0, 0);
  result.setDate(result.getDate() - ((result.getDay() + 6) % 7));
  return result;
}

function dateKey(date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-');
}

function formatTime(value) {
  return new Date(value).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function SpaceBookingPage() {
  const token = localStorage.getItem('access_token');

  const [weekStart, setWeekStart] = useState(() =>
    startOfWeek(new Date()),
  );
  const [spaces, setSpaces] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const [form, setForm] = useState({
    spaceId: '',
    date: dateKey(new Date()),
    startTime: '09:00',
    endTime: '10:00',
  });

  const days = useMemo(
    () =>
      Array.from({ length: 7 }, (_, index) => {
        const day = new Date(weekStart);
        day.setDate(day.getDate() + index);
        return day;
      }),
    [weekStart],
  );

  const weekEnd = useMemo(() => {
    const end = new Date(weekStart);
    end.setDate(end.getDate() + 7);
    return end;
  }, [weekStart]);

  const loadCalendar = useCallback(async () => {
    if (!token) {
      setError('Please sign in to view the booking calendar.');
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');

    try {
      const headers = {
        Authorization: `Bearer ${token}`,
      };

      const [spaceResponse, bookingResponse] = await Promise.all([
        fetch(`${API_URL}/bookings/spaces`, { headers }),
        fetch(
          `${API_URL}/bookings/calendar?start=${encodeURIComponent(weekStart.toISOString())}&end=${encodeURIComponent(weekEnd.toISOString())}`,
          { headers },
        ),
      ]);

      if (!spaceResponse.ok || !bookingResponse.ok) {
        throw new Error('Could not load calendar. Please sign in again or retry.');
      }

      const [spaceData, bookingData] = await Promise.all([
        spaceResponse.json(),
        bookingResponse.json(),
      ]);

      setSpaces(spaceData);
      setBookings(bookingData);

      setForm((current) => ({
        ...current,
        spaceId: current.spaceId || String(spaceData[0]?.id || ''),
      }));
    } catch (err) {
      setError(err.message || 'Unable to load bookings.');
    } finally {
      setLoading(false);
    }
  }, [token, weekStart, weekEnd]);

  useEffect(() => {
    loadCalendar();
  }, [loadCalendar]);

  function moveWeek(amount) {
    setWeekStart((current) => {
      const next = new Date(current);
      next.setDate(next.getDate() + amount * 7);
      return next;
    });
  }

  function updateForm(event) {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
    setMessage('');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setMessage('');

    const startTime = new Date(
      `${form.date}T${form.startTime}:00`,
    );
    const endTime = new Date(
      `${form.date}T${form.endTime}:00`,
    );

    if (endTime <= startTime) {
      setError('End time must be later than start time.');
      return;
    }

    try {
      const response = await fetch(`${API_URL}/bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          spaceId: Number(form.spaceId),
          startTime: startTime.toISOString(),
          endTime: endTime.toISOString(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          Array.isArray(data.message)
            ? data.message.join(', ')
            : data.message || 'Booking could not be created.',
        );
      }

      setMessage('Your booking request was saved successfully.');
      await loadCalendar();
    } catch (err) {
      setError(err.message || 'Booking could not be created.');
    }
  }

  const dateRange = `${days[0].toLocaleDateString([], {
    month: 'short',
    day: 'numeric',
  })} – ${days[6].toLocaleDateString([], {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })}`;

  return (
    <main className="container calendar-page">
      <header className="calendar-header">
        <div>
          <p className="eyebrow">Library facilities</p>
          <h1>Space booking calendar</h1>
          <p>View weekly availability and reserve a study space.</p>
        </div>

        <div className="calendar-navigation">
          <button type="button" onClick={() => moveWeek(-1)}>
            Previous
          </button>
          <button
            type="button"
            onClick={() => setWeekStart(startOfWeek(new Date()))}
          >
            Today
          </button>
          <button type="button" onClick={() => moveWeek(1)}>
            Next
          </button>
        </div>
      </header>

      <p className="calendar-week-label">{dateRange}</p>

      {error && <p className="error-message" role="alert">{error}</p>}
      {message && <p className="calendar-success" role="status">{message}</p>}

      <section className="calendar-shell">
        <div className="calendar-grid">
          {days.map((day) => {
            const key = dateKey(day);
            const dayBookings = bookings.filter(
              (booking) =>
                dateKey(new Date(booking.startTime)) === key,
            );

            return (
              <article className="calendar-day" key={key}>
                <div className="calendar-day-heading">
                  <span>
                    {day.toLocaleDateString([], { weekday: 'short' })}
                  </span>
                  <strong>{day.getDate()}</strong>
                </div>

                <div className="calendar-day-events">
                  {dayBookings.length === 0 ? (
                    <p className="calendar-empty">No bookings</p>
                  ) : (
                    dayBookings.map((booking) => (
                      <div
                        className={`booking-event booking-${booking.status.toLowerCase()}`}
                        key={booking.id}
                      >
                        <strong>{booking.space.name}</strong>
                        <span>
                          {formatTime(booking.startTime)} – {formatTime(booking.endTime)}
                        </span>
                        <small>{booking.status.toLowerCase()}</small>
                      </div>
                    ))
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {loading && <p className="calendar-loading">Loading bookings...</p>}
        {!loading && bookings.length === 0 && (
          <p className="calendar-footnote">
            No bookings recorded for this week yet.
          </p>
        )}
      </section>

      <section className="calendar-booking-panel">
        <div>
          <p className="eyebrow">Make a reservation</p>
          <h2>Book a library space</h2>
          <p>
            Choose a space and time. The server checks for overlapping
            reservations before saving your request.
          </p>
        </div>

        <form className="calendar-booking-form" onSubmit={handleSubmit}>
          <label>
            Library space
            <select
              name="spaceId"
              value={form.spaceId}
              onChange={updateForm}
              required
            >
              <option value="">Choose a space</option>
              {spaces.map((space) => (
                <option value={space.id} key={space.id}>
                  {space.name} (capacity {space.capacity})
                </option>
              ))}
            </select>
          </label>

          <label>
            Date
            <input
              name="date"
              type="date"
              value={form.date}
              onChange={updateForm}
              required
            />
          </label>

          <label>
            Start time
            <input
              name="startTime"
              type="time"
              value={form.startTime}
              onChange={updateForm}
              required
            />
          </label>

          <label>
            End time
            <input
              name="endTime"
              type="time"
              value={form.endTime}
              onChange={updateForm}
              required
            />
          </label>

          <button
            type="submit"
            disabled={loading || spaces.length === 0}
          >
            Request booking
          </button>
        </form>
      </section>
    </main>
  );
}

export default SpaceBookingPage;
