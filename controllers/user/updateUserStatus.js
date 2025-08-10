const pool = require('../../db/db');
const bcrypt = require('bcrypt');
const User = require('../../entities/User');

// PUT user státuszának frissítése
exports.updateUserStatus = async (req, res) => {
    const { status } = req.body;
    const { id } = req.params;

    if (status === undefined) {
        return res.status(400).json({ error: 'status kötelező' });
    }

    try {
        const updatedUser = await User.query().patchAndFetchById(id, { status });

        if (!updatedUser) {
            return res.status(404).json({ error: 'User nem található' });
        }

        res.json({ message: 'Status frissítve', user: updatedUser });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Adatbázis hiba' });
    }
};

