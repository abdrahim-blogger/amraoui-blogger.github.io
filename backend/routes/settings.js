const express = require('express');
const router = express.Router();
const db = require('../config/database');

// GET all settings
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM settings');

    const settings = {};
    rows.forEach(row => {
      try {
        // Try to parse JSON values
        settings[row.setting_key] = JSON.parse(row.setting_value);
      } catch (e) {
        // If not JSON, use as string
        settings[row.setting_key] = row.setting_value;
      }
    });

    res.json(settings);
  } catch (error) {
    console.error('Error fetching settings:', error);
    res.status(500).json({ error: 'Failed to fetch settings' });
  }
});

// GET single setting by key
router.get('/:key', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM settings WHERE setting_key = ?',
      [req.params.key]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Setting not found' });
    }

    const row = rows[0];
    let value;
    try {
      value = JSON.parse(row.setting_value);
    } catch (e) {
      value = row.setting_value;
    }

    res.json({ key: row.setting_key, value });
  } catch (error) {
    console.error('Error fetching setting:', error);
    res.status(500).json({ error: 'Failed to fetch setting' });
  }
});

// UPDATE or CREATE setting
router.put('/:key', async (req, res) => {
  try {
    const { value } = req.body;

    if (value === undefined) {
      return res.status(400).json({ error: 'Value is required' });
    }

    // Convert value to JSON string if it's an object or array
    const settingValue = typeof value === 'object'
      ? JSON.stringify(value)
      : String(value);

    const [result] = await db.query(
      `INSERT INTO settings (setting_key, setting_value)
       VALUES (?, ?)
       ON DUPLICATE KEY UPDATE setting_value = ?`,
      [req.params.key, settingValue, settingValue]
    );

    res.json({
      message: 'Setting updated successfully',
      key: req.params.key,
      value
    });
  } catch (error) {
    console.error('Error updating setting:', error);
    res.status(500).json({ error: 'Failed to update setting' });
  }
});

// DELETE setting
router.delete('/:key', async (req, res) => {
  try {
    const [result] = await db.query(
      'DELETE FROM settings WHERE setting_key = ?',
      [req.params.key]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Setting not found' });
    }

    res.json({ message: 'Setting deleted successfully' });
  } catch (error) {
    console.error('Error deleting setting:', error);
    res.status(500).json({ error: 'Failed to delete setting' });
  }
});

module.exports = router;
