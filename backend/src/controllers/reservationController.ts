import { Request, Response } from 'express';
import pool from '../config/database.js';
import { Reservation } from '../types.js';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

// Convert camelCase to snake_case for database
const toSnakeCase = (obj: any): any => {
  const snakeObj: any = {};
  for (const key in obj) {
    const snakeKey = key.replace(/[A-Z]/g, letter => `_${letter.toLowerCase()}`);
    snakeObj[snakeKey] = obj[key];
  }
  return snakeObj;
};

// Convert snake_case to camelCase for frontend
const toCamelCase = (obj: any): any => {
  const camelObj: any = {};
  for (const key in obj) {
    const camelKey = key.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());
    camelObj[camelKey] = obj[key];
  }
  return camelObj;
};

export const getAllReservations = async (req: Request, res: Response) => {
  try {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM reservations ORDER BY wedding_date ASC'
    );
    const reservations = rows.map(row => toCamelCase(row));
    res.json(reservations);
  } catch (error) {
    console.error('Error fetching reservations:', error);
    res.status(500).json({ error: 'Failed to fetch reservations' });
  }
};

export const getReservationById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM reservations WHERE id = ?',
      [id]
    );
    
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Reservation not found' });
    }
    
    res.json(toCamelCase(rows[0]));
  } catch (error) {
    console.error('Error fetching reservation:', error);
    res.status(500).json({ error: 'Failed to fetch reservation' });
  }
};

export const createReservation = async (req: Request, res: Response) => {
  try {
    const reservation: Reservation = req.body;
    const dbReservation = toSnakeCase(reservation);
    
    const [result] = await pool.query<ResultSetHeader>(
      `INSERT INTO reservations 
       (id, customer_name, wedding_date, suit_type, size, phone_number, 
        down_payment, remaining_amount, notes, shoe_size, reminder_days, returned) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        dbReservation.id,
        dbReservation.customer_name,
        dbReservation.wedding_date,
        dbReservation.suit_type,
        dbReservation.size,
        dbReservation.phone_number,
        dbReservation.down_payment,
        dbReservation.remaining_amount,
        dbReservation.notes || null,
        dbReservation.shoe_size || null,
        dbReservation.reminder_days || 3,
        dbReservation.returned || false
      ]
    );
    
    res.status(201).json({ message: 'Reservation created successfully', id: reservation.id });
  } catch (error) {
    console.error('Error creating reservation:', error);
    res.status(500).json({ error: 'Failed to create reservation' });
  }
};

export const updateReservation = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const reservation: Reservation = req.body;
    const dbReservation = toSnakeCase(reservation);
    
    const [result] = await pool.query<ResultSetHeader>(
      `UPDATE reservations SET 
       customer_name = ?, wedding_date = ?, suit_type = ?, size = ?, 
       phone_number = ?, down_payment = ?, remaining_amount = ?, 
       notes = ?, shoe_size = ?, reminder_days = ?, returned = ?
       WHERE id = ?`,
      [
        dbReservation.customer_name,
        dbReservation.wedding_date,
        dbReservation.suit_type,
        dbReservation.size,
        dbReservation.phone_number,
        dbReservation.down_payment,
        dbReservation.remaining_amount,
        dbReservation.notes || null,
        dbReservation.shoe_size || null,
        dbReservation.reminder_days || 3,
        dbReservation.returned || false,
        id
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
};

export const deleteReservation = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const [result] = await pool.query<ResultSetHeader>(
      'DELETE FROM reservations WHERE id = ?',
      [id]
    );
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Reservation not found' });
    }
    
    res.json({ message: 'Reservation deleted successfully' });
  } catch (error) {
    console.error('Error deleting reservation:', error);
    res.status(500).json({ error: 'Failed to delete reservation' });
  }
};
