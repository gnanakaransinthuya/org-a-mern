const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const Booking = require('./models/Booking');
const Consultant = require('./models/Consultant');
const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.error(err));

// READ: Get all bookings
app.get('/api/bookings', async (req, res) => {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json(bookings);
});

// CREATE: Submit a new booking
app.post('/api/bookings', async (req, res) => {
    const newBooking = new Booking(req.body);
    const saved = await newBooking.save();
    res.status(201).json(saved);
});

// UPDATE: Change booking status
app.patch('/api/bookings/:id', async (req, res) => {
    const updated = await Booking.findByIdAndUpdate(
        req.params.id,
        { status: req.body.status },
        { new: true }
    );
    res.json(updated);
});

// DELETE: Remove a booking
app.delete('/api/bookings/:id', async (req, res) => {
    await Booking.findByIdAndDelete(req.params.id);
    res.json({ message: 'Booking deleted' });
});

app.get('/api/consultants', async (req, res) => {
  const consultants = await Consultant.find();
  res.json(consultants);
});
app.listen(5000, () => console.log('Server running on port 5000'));