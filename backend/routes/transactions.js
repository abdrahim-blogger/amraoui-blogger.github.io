const express = require('express');
const router = express.Router();
const db = require('../config/database');

// GET all transactions
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM transactions ORDER BY date DESC'
    );

    const transactions = rows.map(row => ({
      id: row.id,
      type: row.type,
      description: row.description,
      amount: parseFloat(row.amount),
      date: row.date
    }));

    res.json(transactions);
  } catch (error) {
    console.error('Error fetching transactions:', error);
    res.status(500).json({ error: 'Failed to fetch transactions' });
  }
});

// GET single transaction by ID
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM transactions WHERE id = ?',
      [req.params.id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    const row = rows[0];
    const transaction = {
      id: row.id,
      type: row.type,
      description: row.description,
      amount: parseFloat(row.amount),
      date: row.date
    };

    res.json(transaction);
  } catch (error) {
    console.error('Error fetching transaction:', error);
    res.status(500).json({ error: 'Failed to fetch transaction' });
  }
});

// CREATE new transaction
router.post('/', async (req, res) => {
  try {
    const { id, type, description, amount, date } = req.body;

    // Validation
    if (!id || !type || !description || amount === undefined || !date) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    if (!['income', 'expense'].includes(type)) {
      return res.status(400).json({ error: 'Invalid transaction type' });
    }

    const [result] = await db.query(
      `INSERT INTO transactions (id, type, description, amount, date)
       VALUES (?, ?, ?, ?, ?)`,
      [id, type, description, amount, date]
    );

    res.status(201).json({
      message: 'Transaction created successfully',
      id: id
    });
  } catch (error) {
    console.error('Error creating transaction:', error);
    res.status(500).json({ error: 'Failed to create transaction' });
  }
});

// UPDATE transaction
router.put('/:id', async (req, res) => {
  try {
    const { type, description, amount, date } = req.body;

    const [result] = await db.query(
      `UPDATE transactions
       SET type = ?, description = ?, amount = ?, date = ?
       WHERE id = ?`,
      [type, description, amount, date, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    res.json({ message: 'Transaction updated successfully' });
  } catch (error) {
    console.error('Error updating transaction:', error);
    res.status(500).json({ error: 'Failed to update transaction' });
  }
});

// DELETE transaction
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await db.query(
      'DELETE FROM transactions WHERE id = ?',
      [req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    res.json({ message: 'Transaction deleted successfully' });
  } catch (error) {
    console.error('Error deleting transaction:', error);
    res.status(500).json({ error: 'Failed to delete transaction' });
  }
});

module.exports = router;
