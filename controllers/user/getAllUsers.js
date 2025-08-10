const pool = require('../../db/db');
const bcrypt = require('bcrypt');
const User = require('../../entities/User');

// GET összes user
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.query();
        res.json(users);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Adatbázis hiba' });
    }
};
