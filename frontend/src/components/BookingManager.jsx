import { useState, useEffect } from 'react';
import axios from 'axios';

export default function BookingManager() {
  const [bookings, setBookings] = useState([]);
  const [formData, setFormData] = useState({
    clientName: '', clientEmail: '', consultantName: '', consultationDate: '', topic: ''
  });

  const fetchBookings = async () => {
    const res = await axios.get('http://localhost:5000/api/bookings');
    setBookings(res.data);
  };

  useEffect(() => { fetchBookings(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/bookings', formData);
    fetchBookings();
  };

  const handleStatusChange = async (id, status) => {
    await axios.patch(`http://localhost:5000/api/bookings/${id}`, { status });
    fetchBookings();
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/bookings/${id}`);
    fetchBookings();
  };

  return (
    <div>
      <h2>Book a Consultation</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Name" onChange={e => setFormData({...formData, clientName: e.target.value})} required />
        <input placeholder="Email" type="email" onChange={e => setFormData({...formData, clientEmail: e.target.value})} required />
        <input placeholder="Consultant" onChange={e => setFormData({...formData, consultantName: e.target.value})} required />
        <input type="date" onChange={e => setFormData({...formData, consultationDate: e.target.value})} required />
        <input placeholder="Topic" onChange={e => setFormData({...formData, topic: e.target.value})} required />
        <button type="submit">Submit Request</button>
      </form>

      <h3>Scheduled Consultations</h3>
      <ul>
        {bookings.map(b => (
          <li key={b._id}>
            {b.clientName} - {b.topic} ({b.status})
            <button onClick={() => handleStatusChange(b._id, 'Confirmed')}>Confirm</button>
            <button onClick={() => handleStatusChange(b._id, 'Completed')}>Complete</button>
            <button onClick={() => handleDelete(b._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}