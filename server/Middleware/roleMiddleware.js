// Middleware to restrict access based on user roles
module.exports = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ message: "Unauthorized. Please log in first." });
        }
        
        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({ 
                message: `Forbidden. You need one of these roles: [${allowedRoles.join(', ')}]` 
            });
        }
        
        next();
    };
};
