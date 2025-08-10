const pool = require('../../db/db');
const bcrypt = require('bcrypt');
const User = require('../../entities/User');

// GET 1 user ID alapján
exports.getUserById = async (req, res) => {
    try {
        const user = await User.query().findById(req.params.id);
        if (!user) {
            return res.status(404).json({ error: 'Nincs ilyen felhasználó' });
        }
        res.json(user);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Adatbázis hiba' });
    }
};
