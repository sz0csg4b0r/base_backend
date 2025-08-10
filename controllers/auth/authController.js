const db = require('../../db/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.login = async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ error: 'Hiányzó felhasználónév vagy jelszó' });
    }

    try {
        const [rows] = await db.query('SELECT * FROM users WHERE username = ?', [username]);

        if (rows.length === 0) {
            return res.status(401).json({ error: 'Hibás felhasználónév vagy jelszó' });
        }

        const user = rows[0];

        // Jelszó ellenőrzés
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ error: 'Hibás felhasználónév vagy jelszó' });
        }

        // JWT token generálása
        const token = jwt.sign(
            { id: user.id, username: user.username },
            process.env.JWT_SECRET || 'titkoskulcs',
            { expiresIn: '1h' }
        );

        res.json({ message: 'Sikeres bejelentkezés', token });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Szerver hiba' });
    }
};
