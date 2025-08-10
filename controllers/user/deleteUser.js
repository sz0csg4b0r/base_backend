const pool = require('../../db/db');
const bcrypt = require('bcrypt');
const User = require('../../entities/User');

// DELETE user
exports.deleteUser = async (req, res) => {
    try {
        const rowsDeleted = await User.query().deleteById(req.params.id);

        if (rowsDeleted === 0) {
            return res.status(404).json({ error: 'Nincs ilyen felhasználó' });
        }
        res.json({ message: 'User törölve' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Adatbázis hiba' });
    }
};
