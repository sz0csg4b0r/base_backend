const express = require('express');
const dotenv = require('dotenv');
dotenv.config();

const userRoutes = require('./routes/userRoutes');
const authRoutes = require('./routes/authRoutes'); // új

const app = express();

app.use(express.json());

// Route-ok regisztrálása
app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes); // új

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server fut a ${PORT} porton`));
