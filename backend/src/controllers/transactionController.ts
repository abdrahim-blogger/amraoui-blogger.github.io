import { Request, Response } from 'express';
import pool from '../config/database.js';
import { Transaction } from '../types.js';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

export const getAllTransactions = async (req: Request, res: Response) => {
  try {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM transactions ORDER BY date DESC'
    );
    res.json(rows);
  } catch (error) {
    console.error('Error fetching transactions:', error);
    res.status(500).json({ error: 'Failed to fetch transactions' });
  }
};

export const createTransaction = async (req: Request, res: Response) => {
  try {
    const transaction: Transaction = req.body;
    
    const [result] = await pool.query<ResultSetHeader>(
      'INSERT INTO transactions (id, type, description, amount, date) VALUES (?, ?, ?, ?, ?)',
      [transaction.id, transaction.type, transaction.description, transaction.amount, transaction.date]
    );
    
    res.status(201).json({ message: 'Transaction created successfully', id: transaction.id });
  } catch (error) {
    console.error('Error creating transaction:', error);
    res.status(500).json({ error: 'Failed to create transaction' });
  }
};

export const deleteTransaction = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const [result] = await pool.query<ResultSetHeader>(
      'DELETE FROM transactions WHERE id = ?',
      [id]
    );
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Transaction not found' });
    }
    
    res.json({ message: 'Transaction deleted successfully' });
  } catch (error) {
    console.error('Error deleting transaction:', error);
    res.status(500).json({ error: 'Failed to delete transaction' });
  }
};
