const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    // Nchoufo l-Authorization Header
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
        return res.status(401).json({ message: "Access Denied. Ma3ndekch l-Token!" });
    }

    try {
        // Verifiaw l-Token b JWT_SECRET li 3ndek f .env
        const verified = jwt.verify(token, process.env.JWT_SECRET);
        req.user = verified; // Hna kan-sauvgardew id dyal user f req
        next(); // Kamel l-khdma
    } catch (err) {
        res.status(403).json({ message: "Token Invalid aw expired!" });
    }
};