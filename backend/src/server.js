require("dotenv").config();
const express = require('express');
const cors = require("cors");

const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');
const publicRoutes = require('./routes/publicRoutes');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/public', publicRoutes);

app.get('/', (req, res) => {
    res.json({ message: 'Backend API is running' });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

