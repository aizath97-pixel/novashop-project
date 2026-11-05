const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {

        // Comprobar que exista un usuario autenticado
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: 'No se ha autenticado al usuario.'
            });
        }

        // Comprobar si el rol tiene permiso
        const userRole = Number(req.user.id_rol);

        if (!allowedRoles.includes(userRole)) {
            return res.status(403).json({
                success: false,
                message: 'No tienes permisos para realizar esta operación.'
            });
        }

        // Autorizar la solicitud
        next();
    };
};

module.exports = authorizeRoles;