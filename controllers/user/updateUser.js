const pool = require('../../db/db');
const bcrypt = require('bcrypt');
const User = require('../../entities/User');



exports.updateUser = async (req, res) => {
    const { username, name, password, status } = req.body;
    const { id } = req.params;

    try {
        const updateData = {};

        if (username) updateData.username = username;
        if (name) updateData.name = name;
        if (password) updateData.password = await bcrypt.hash(password, 10);
        if (status !== undefined) updateData.status = status;

        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({ error: 'Nincs frissítendő adat' });
        }

        const updatedUser = await User.query().patchAndFetchById(id, updateData);

        if (!updatedUser) {
            return res.status(404).json({ error: 'User nem található' });
        }

        res.json({ message: 'User frissítve', user: updatedUser });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Adatbázis hiba' });
    }
};