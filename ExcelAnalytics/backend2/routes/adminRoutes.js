const express = require("express");
const router = express.Router();
const db = require("../db"); // your db connection file

// ✅ Get all users
router.get("/users", (req, res) => {
  const query = "SELECT id, name, email, role FROM users";
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json(results);
  });
});

// ✅ Promote user to admin
router.put("/users/:id/promote", (req, res) => {
  const { id } = req.params;
  const query = "UPDATE users SET role = 'admin' WHERE id = ?";
  db.query(query, [id], (err, result) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json({ message: "User promoted to admin successfully" });
  });
});

// ✅ Delete user
router.delete("/users/:id", (req, res) => {
  const { id } = req.params;
  const query = "DELETE FROM users WHERE id = ?";
  db.query(query, [id], (err, result) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json({ message: "User deleted successfully" });
  });
});

module.exports = router;
