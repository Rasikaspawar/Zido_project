// backend2/routes/uploadRoutes.js
const express = require('express');
const router = express.Router();
const multer = require('multer');
const xlsx = require('xlsx');
const db = require('../db');
const path = require('path');
const fs = require('fs');

// ✅ Multer storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `excel_${Date.now()}${ext}`);
  },
});

// ✅ Accept only Excel files (.xls, .xlsx)
const fileFilter = (req, file, cb) => {
  const allowedTypes = ['.xls', '.xlsx'];
  const ext = path.extname(file.originalname).toLowerCase();
  if (allowedTypes.includes(ext)) {
    cb(null, true);
  } else {
    cb(new Error('❌ Only Excel files (.xls, .xlsx) are allowed!'), false);
  }
};

const upload = multer({ storage, fileFilter });

// ✅ Upload Excel Route
router.post('/upload', upload.single('file'), (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: '❌ No file uploaded' });

    const filePath = req.file.path;
    const userId = req.body.userId;
    if (!userId) return res.status(400).json({ error: '❌ User ID is required' });

    const workbook = xlsx.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    const jsonData = xlsx.utils.sheet_to_json(sheet);

    const columnsCount = Object.keys(jsonData[0] || {}).length;
    const rowsCount = jsonData.length;

    // ✅ Save metadata in MySQL
    const sql = `INSERT INTO uploads (user_id, file_name, upload_date, columns_count, rows_count) VALUES (?, ?, NOW(), ?, ?)`;
    db.query(sql, [userId, req.file.filename, columnsCount, rowsCount], (err, result) => {
      if (err) {
        console.error('❌ DB insert failed:', err);
        return res.status(500).json({ error: '❌ Failed to save metadata' });
      }

      res.json({ message: '✅ File uploaded and processed', data: jsonData });
    });
  } catch (err) {
    console.error('❌ Upload error:', err);
    res.status(500).json({ error: '❌ Internal server error' });
  }
});

router.get('/upload-history/:userId', (req, res) => {
  const { userId } = req.params;
  const sql = `
    SELECT file_name, upload_date, columns_count, rows_count
    FROM uploads
    WHERE user_id = ? AND upload_date >= DATE_SUB(NOW(), INTERVAL 7 DAY)
    ORDER BY upload_date DESC
  `;
  db.query(sql, [userId], (err, results) => {
    if (err) {
      console.error("History Error:", err);
      return res.status(500).send('❌ Error fetching history');
    }
    res.send(results);
  });
});


module.exports = router;
