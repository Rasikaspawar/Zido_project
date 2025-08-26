const express = require('express');
const cors = require('cors');
const app = express();
const authRoutes = require('./routes/authRoutes');
const uploadRoutes = require('./routes/uploadRoutes');
const adminRoutes = require('./routes/adminRoutes');
const db = require('./db');
app.use(cors());
app.use(express.json());
app.use('/api', authRoutes);
app.use('/api', uploadRoutes);
app.use('/api/admin', adminRoutes);
app.listen(5000, () => {
 console.log('Server running on http://localhost:5000');
});