const pool = require('../../db/db');
const bcrypt = require('bcrypt');
const User = require('../../entities/User');

// PUT user jelszavának frissítése
exports.updateUserPassword = async (req, res) => {
    const { password } = req.body;
    const { id } = req.params;

    if (!password) {
        return res.status(400).json({ error: 'password kötelező' });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        const updatedUser = await User.query().patchAndFetchById(id, { password: hashedPassword });

        if (!updatedUser) {
            return res.status(404).json({ error: 'User nem található' });
        }

        res.json({ message: 'Jelszó frissítve' });
    } catch (err) {
        console.error('Hiba részletei:', err);
        res.status(500).json({ error: 'Adatbázis hiba', details: err.message });
    }
};