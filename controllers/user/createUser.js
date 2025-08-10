const pool = require('../../db/db');
const bcrypt = require('bcrypt');
const User = require('../../entities/User');



// POST új user
exports.createUser = async (req, res) => {
    const { username, name, password } = req.body;
    if (!username || !name || !password) {
        return res.status(400).json({ error: 'username, name és password kötelező' });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.query().insert({
            username,
            name,
            password: hashedPassword,
            status: 1
        });

        res.status(201).json({ message: 'User létrehozva', userid: newUser.id });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Adatbázis hiba' });
    }
};
