const jwt = require('jsonwebtoken');

const authenticateToken = (req, res, next) => {
    // Token a header-ből: Authorization: Bearer <token>
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Token hiányzik vagy érvénytelen' });
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) return res.status(403).json({ error: 'Token érvénytelen vagy lejárt' });

        req.user = user; // A tokenben lévő payloadot átadjuk a következő middleware-eknek/route-nak
        next();
    });
};

module.exports = authenticateToken;