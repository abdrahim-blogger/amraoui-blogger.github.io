const express = require('express');
const router = express.Router();
const db = require('../config/database');

// GET all reservations
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM reservations ORDER BY wedding_date ASC'
    );

    // Convert database fields to camelCase for frontend
    const reservations = rows.map(row => ({
      id: row.id,
      customerName: row.customer_name,
      weddingDate: row.wedding_date,
      suitType: row.suit_type,
      size: row.size,
      phoneNumber: row.phone_number,
      downPayment: parseFloat(row.down_payment),
      remainingAmount: parseFloat(row.remaining_amount),
      notes: row.notes,
      shoeSize: row.shoe_size,
      reminderDays: row.reminder_days,
      returned: Boolean(row.returned)
    }));

    res.json(reservations);
  } catch (error) {
    console.error('Error fetching reservations:', error);
    res.status(500).json({ error: 'Failed to fetch reservations' });
  }
});

// GET single reservation by ID
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM reservations WHERE id = ?',
      [req.params.id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Reservation not found' });
    }

    const row = rows[0];
    const reservation = {
      id: row.id,
      customerName: row.customer_name,
      weddingDate: row.wedding_date,
      suitType: row.suit_type,
      size: row.size,
      phoneNumber: row.phone_number,
      downPayment: parseFloat(row.down_payment),
      remainingAmount: parseFloat(row.remaining_amount),
      notes: row.notes,
      shoeSize: row.shoe_size,
      reminderDays: row.reminder_days,
      returned: Boolean(row.returned)
    };

    res.json(reservation);
  } catch (error) {
    console.error('Error fetching reservation:', error);
    res.status(500).json({ error: 'Failed to fetch reservation' });
  }
});

// CREATE new reservation
router.post('/', async (req, res) => {
  try {
    const {
      id,
      customerName,
      weddingDate,
      suitType,
      size,
      phoneNumber,
      downPayment,
      remainingAmount,
      notes,
      shoeSize,
      reminderDays,
      returned
    } = req.body;

    // Validation
    if (!id || !customerName || !weddingDate || !suitType || !size || !phoneNumber) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const [result] = await db.query(
      `INSERT INTO reservations
       (id, customer_name, wedding_date, suit_type, size, phone_number,
        down_payment, remaining_amount, notes, shoe_size, reminder_days, returned)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        customerName,
        weddingDate,
        suitType,
        size,
        phoneNumber,
        downPayment || 0,
        remainingAmount || 0,
        notes || null,
        shoeSize || null,
        reminderDays || 3,
        returned || false
      ]
    );

    res.status(201).json({
      message: 'Reservation created successfully',
      id: id
    });
  } catch (error) {
    console.error('Error creating reservation:', error);
    res.status(500).json({ error: 'Failed to create reservation' });
  }
});

// UPDATE reservation
router.put('/:id', async (req, res) => {
  try {
    const {
      customerName,
      weddingDate,
      suitType,
      size,
      phoneNumber,
      downPayment,
      remainingAmount,
      notes,
      shoeSize,
      reminderDays,
      returned
    } = req.body;

    const [result] = await db.query(
      `UPDATE reservations
       SET customer_name = ?, wedding_date = ?, suit_type = ?, size = ?,
           phone_number = ?, down_payment = ?, remaining_amount = ?,
           notes = ?, shoe_size = ?, reminder_days = ?, returned = ?
       WHERE id = ?`,
      [
        customerName,
        weddingDate,
        suitType,
        size,
        phoneNumber,
        downPayment,
        remainingAmount,
        notes,
        shoeSize,
        reminderDays,
        returned,
        req.params.id
      ]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Reservation not found' });
    }

    res.json({ message: 'Reservation updated successfully' });
  } catch (error) {
    console.error('Error updating reservation:', error);
    res.status(500).json({ error: 'Failed to update reservation' });
  }
});

// DELETE reservation
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await db.query(
      'DELETE FROM reservations WHERE id = ?',
      [req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Reservation not found' });
    }

    res.json({ message: 'Reservation deleted successfully' });
  } catch (error) {
    console.error('Error deleting reservation:', error);
    res.status(500).json({ error: 'Failed to delete reservation' });
  }
});

module.exports = router;
