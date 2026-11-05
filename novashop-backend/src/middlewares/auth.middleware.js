const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
    // 1. Obtener el encabezado Authorization
    const authHeader = req.headers.authorization;

    // 2. Comprobar que exista y tenga el formato Bearer
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            success: false,
            message: 'Acceso no autorizado. Se requiere un token.'
        });
    }

    // 3. Extraer el token
    const token = authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Token no proporcionado correctamente.'
        });
    }

    try {
        // 4. Verificar la validez del token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // 5. Guardar los datos del usuario en la solicitud
        req.user = decoded;

        // 6. Permitir que continúe la petición
        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Token inválido o expirado.'
        });
    }
};

module.exports = authMiddleware;