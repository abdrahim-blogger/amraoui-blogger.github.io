import { Request, Response } from 'express';
import pool from '../config/database.js';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

export const getSettings = async (req: Request, res: Response) => {
  try {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT setting_key, setting_value FROM settings'
    );
    
    const settings: any = {};
    rows.forEach(row => {
      const key = row.setting_key.replace(/_([a-z])/g, (_: string, letter: string) => letter.toUpperCase());
      settings[key] = isNaN(Number(row.setting_value)) ? row.setting_value : Number(row.setting_value);
    });
    
    res.json(settings);
  } catch (error) {
    console.error('Error fetching settings:', error);
    res.status(500).json({ error: 'Failed to fetch settings' });
  }
};

export const updateSettings = async (req: Request, res: Response) => {
  try {
    const settings = req.body;
    
    for (const [key, value] of Object.entries(settings)) {
      const snakeKey = key.replace(/[A-Z]/g, letter => `_${letter.toLowerCase()}`);
      
      await pool.query(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [snakeKey, String(value), String(value)]
      );
    }
    
    res.json({ message: 'Settings updated successfully' });
  } catch (error) {
    console.error('Error updating settings:', error);
    res.status(500).json({ error: 'Failed to update settings' });
  }
};
