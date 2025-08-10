const pool = require('../../db/db');
const bcrypt = require('bcrypt');
const User = require('../../entities/User');


exports.updateUserName = async (req, res) => {
    const { id } = req.params;
    const { username } = req.body;

    try {
        // 1️⃣ Megnézzük, hogy van-e már ilyen felhasználónév
        const existingUser = await User.query()
            .where('username', username)
            .whereNot('id', id)
            .first();

        if (existingUser) {
            return res.status(400).json({ error: 'Ez a felhasználónév már foglalt.' });
        }

        // 2️⃣ Update a rekord
        const updatedUser = await User.query()
            .patchAndFetchById(id, { username });

        if (!updatedUser) {
            return res.status(404).json({ error: 'Nincs ilyen felhasználó.' });
        }

        res.json(updatedUser);
    } catch (err) {
        console.error('updateUserName hiba:', err);
        res.status(500).json({ error: 'Adatbázis hiba.' });
    }
};