const db = require("../config/database");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Validar el formato del correo electrónico
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Iniciar sesión de un usuario
exports.login = async (req, res) => {
  try {
    // 1. Obtener las credenciales
    const { email, password } = req.body || {};

    // 2. Validar los campos obligatorios y sus tipos
    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message:
          "El correo electrónico y la contraseña son obligatorios y deben ser texto",
      });
    }

    // 3. Normalizar y validar el correo electrónico
    const emailNormalizado = email.trim().toLowerCase();

    if (!emailRegex.test(emailNormalizado)) {
      return res.status(400).json({
        success: false,
        message: "El formato del correo electrónico no es válido",
      });
    }

    // 4. Buscar al usuario en la base de datos
    const [users] = await db.query(
      `SELECT u.id_usuario, u.nombre, u.email,
              u.password_hash, u.id_rol, r.nombre_rol
       FROM usuarios u
       INNER JOIN roles r ON u.id_rol = r.id_rol
       WHERE u.email = ?`,
      [emailNormalizado],
    );

    // 5. Comprobar si el usuario existe
    if (users.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Credenciales incorrectas",
      });
    }

    const user = users[0];

    // 6. Comparar la contraseña con el hash almacenado
    const passwordMatch = await bcrypt.compare(password, user.password_hash);

    if (!passwordMatch) {
      return res.status(401).json({
        success: false,
        message: "Credenciales incorrectas",
      });
    }

    // 7. Permitir el acceso únicamente a Administradores y Vendedores
    if (![1, 2].includes(Number(user.id_rol))) {
      return res.status(403).json({
        success: false,
        message: "Tu cuenta no tiene permisos para acceder a NovaShop",
      });
    }

    // 8. Comprobar que exista la clave secreta JWT
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET no está configurada");
    }

    // 9. Generar el token JWT
    const token = jwt.sign(
      {
        id_usuario: user.id_usuario,
        id_rol: user.id_rol,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1h",
      },
    );

    // 10. Devolver la respuesta sin exponer el hash
    return res.status(200).json({
      success: true,
      message: "Inicio de sesión exitoso",
      data: {
        id_usuario: user.id_usuario,
        nombre: user.nombre,
        email: user.email,
        rol: user.nombre_rol,
        token,
      },
    });
  } catch (error) {
    console.error("[Auth] Error al iniciar sesión:", error.message);

    return res.status(500).json({
      success: false,
      message: "Error interno al iniciar sesión",
    });
  }
};
