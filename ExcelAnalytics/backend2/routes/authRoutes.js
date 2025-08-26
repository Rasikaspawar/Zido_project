const express = require('express');
const router = express.Router();
const db = require('../db');

// ✅ Register and Return Role
router.post('/register', (req, res) => {
  const { name, email, password, role } = req.body;
  const insertSql = 'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)';

  db.query(insertSql, [name, email, password, role], (err, result) => {
    if (err) {
      console.error('❌ Registration Error:', err);
      return res.status(500).send('❌ Registration failed');
    }

    const fetchSql = 'SELECT id, name, email, role FROM users WHERE email = ?';
    db.query(fetchSql, [email], (err2, result2) => {
      if (err2) {
        console.error('❌ Fetch Error:', err2);
        return res.status(500).send('❌ Could not retrieve user');
      }

      if (result2.length > 0) {
        return res.status(200).json(result2[0]);
      } else {
        return res.status(404).send('❌ User not found');
      }
    });
  });
});

// ✅ Login
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  const sql = 'SELECT * FROM users WHERE email = ? AND password = ?';

  db.query(sql, [email, password], (err, results) => {
    if (err || results.length === 0) {
      return res.status(401).send('❌ Invalid email or password');
    }

    const user = results[0];
    const logSql = 'INSERT INTO user_logs (user_id, action, timestamp) VALUES (?, "login", NOW())';
    db.query(logSql, [user.id]);

    res.send({
      message: '✅ Login successful',
      userId: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    });
  });
});

// ✅ Logout
router.post('/logout', (req, res) => {
  const { userId } = req.body;
  const logSql = 'INSERT INTO user_logs (user_id, action, timestamp) VALUES (?, "logout", NOW())';

  db.query(logSql, [userId], err => {
    if (err) return res.status(500).send('❌ Logout failed');
    res.send('✅ Logout recorded');
  });
});

// ✅ Fetch User Logs
router.get('/user-logs/:userId', (req, res) => {
  const { userId } = req.params;
  const sql = `
    SELECT action, timestamp
    FROM user_logs
    WHERE user_id = ?
    ORDER BY timestamp DESC
  `;

  db.query(sql, [userId], (err, results) => {
    if (err) return res.status(500).send('❌ Error fetching logs');
    res.send(results);
  });
});

// ✅ Reset Password
router.post('/reset-password', (req, res) => {
  const { email, newPassword } = req.body;
  const sql = 'UPDATE users SET password = ? WHERE email = ?';

  db.query(sql, [newPassword, email], (err, result) => {
    if (err) return res.status(500).send('❌ Reset failed');
    if (result.affectedRows === 0) return res.status(404).send('❌ Email not found');
    res.send('✅ Password updated');
  });
});

// ✅ Get All Users (Admin)
router.get('/all-users', (req, res) => {
  const getUsersSql = 'SELECT id, name, email, role, created_at, updated_at FROM users';

  db.query(getUsersSql, (err, result) => {
    if (err) {
      console.error('Error fetching users:', err);
      return res.status(500).json({ error: 'Internal server error' });
    }
    res.json(result);
  });
});

// ✅ Update Role (Admin Control)
router.put('/change-role', (req, res) => {
  const { userId, newRole } = req.body;
  const sql = 'UPDATE users SET role = ? WHERE id = ?';

  db.query(sql, [newRole, userId], (err, result) => {
    if (err) return res.status(500).send('❌ Failed to update role');
    res.send('✅ Role updated');
  });
});

// ✅ Delete User (Admin Control)
router.delete('/delete-user/:userId', (req, res) => {
  const { userId } = req.params;
  const sql = 'DELETE FROM users WHERE id = ?';

  db.query(sql, [userId], (err, result) => {
    if (err) return res.status(500).send('❌ Failed to delete user');
    res.send('✅ User deleted');
  });
});

module.exports = router;
