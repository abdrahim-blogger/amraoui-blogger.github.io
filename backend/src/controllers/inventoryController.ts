import { Request, Response } from 'express';
import pool from '../config/database.js';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

export const getInventory = async (req: Request, res: Response) => {
  try {
    const [suitTypes] = await pool.query<RowDataPacket[]>(
      'SELECT value FROM inventory WHERE category = ? ORDER BY sort_order',
      ['suit_types']
    );
    
    const [suitSizes] = await pool.query<RowDataPacket[]>(
      'SELECT value FROM inventory WHERE category = ? ORDER BY sort_order',
      ['suit_sizes']
    );
    
    const [shoeSizes] = await pool.query<RowDataPacket[]>(
      'SELECT value FROM inventory WHERE category = ? ORDER BY sort_order',
      ['shoe_sizes']
    );
    
    res.json({
      suitTypes: suitTypes.map(row => row.value),
      suitSizes: suitSizes.map(row => row.value),
      shoeSizes: shoeSizes.map(row => row.value)
    });
  } catch (error) {
    console.error('Error fetching inventory:', error);
    res.status(500).json({ error: 'Failed to fetch inventory' });
  }
};

export const updateInventory = async (req: Request, res: Response) => {
  try {
    const { suitTypes, suitSizes, shoeSizes } = req.body;
    
    const connection = await pool.getConnection();
    await connection.beginTransaction();
    
    try {
      // Delete existing inventory
      await connection.query('DELETE FROM inventory');
      
      // Insert suit types
      if (suitTypes && suitTypes.length > 0) {
        for (let i = 0; i < suitTypes.length; i++) {
          await connection.query(
            'INSERT INTO inventory (category, value, sort_order) VALUES (?, ?, ?)',
            ['suit_types', suitTypes[i], i + 1]
          );
        }
      }
      
      // Insert suit sizes
      if (suitSizes && suitSizes.length > 0) {
        for (let i = 0; i < suitSizes.length; i++) {
          await connection.query(
            'INSERT INTO inventory (category, value, sort_order) VALUES (?, ?, ?)',
            ['suit_sizes', suitSizes[i], i + 1]
          );
        }
      }
      
      // Insert shoe sizes
      if (shoeSizes && shoeSizes.length > 0) {
        for (let i = 0; i < shoeSizes.length; i++) {
          await connection.query(
            'INSERT INTO inventory (category, value, sort_order) VALUES (?, ?, ?)',
            ['shoe_sizes', shoeSizes[i], i + 1]
          );
        }
      }
      
      await connection.commit();
      res.json({ message: 'Inventory updated successfully' });
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Error updating inventory:', error);
    res.status(500).json({ error: 'Failed to update inventory' });
  }
};
