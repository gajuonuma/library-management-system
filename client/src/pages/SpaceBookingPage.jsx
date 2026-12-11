
import { useState } from 'react';

function SpaceBookingPage() {
  const [form, setForm] = useState({
    space: '',
    date: '',
    startTime: '',
    endTime: '',
  });

  const [message, setMessage] = useState('');

  function handleChange(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });

    setMessage('');
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (form.endTime <= form.startTime) {
      setMessage('End time must be later than start time.');
      return;
    }

    setMessage(
      `Form completed for ${form.space} on ${form.date}, from ${form.startTime} to ${form.endTime}. This is a form confirmation only; no booking has been saved.`,
    );
  }

  return (
    <main className="container form-page">
      <h1>Space Booking</h1>
      <p>Complete the form to request a library space.</p>

      {message && <p className="status-message">{message}</p>}

      <form className="app-form" onSubmit={handleSubmit}>
        <label htmlFor="space">Select a space</label>
        <select
          id="space"
          name="space"
          value={form.space}
          onChange={handleChange}
          required
        >
          <option value="">Choose a space</option>
          <option value="Reading Room">Reading Room</option>
          <option value="Study Room">Study Room</option>
          <option value="Group Discussion Room">Group Discussion Room</option>
          <option value="Computer Lab">Computer Lab</option>
        </select>

        <label htmlFor="date">Booking date</label>
        <input
          id="date"
          name="date"
          type="date"
          min={new Date().toLocaleDateString('en-CA')}
          value={form.date}
          onChange={handleChange}
          required
        />

        <label htmlFor="startTime">Start time</label>
        <input
          id="startTime"
          name="startTime"
          type="time"
          value={form.startTime}
          onChange={handleChange}
          required
        />

        <label htmlFor="endTime">End time</label>
        <input
          id="endTime"
          name="endTime"
          type="time"
          value={form.endTime}
          onChange={handleChange}
          required
        />

        <button type="submit">Submit Booking Form</button>
      </form>
    </main>
  );
}

export default SpaceBookingPage;
