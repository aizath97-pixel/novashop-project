const db = require('../config/database');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Validar el formato del correo electrónico
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Registrar un nuevo usuario
exports.register = async (req, res) => {
  try {
    // 1. Obtener los datos enviados por el cliente
    const { nombre, email, telefono, password } = req.body || {};

    // 2. Validar los campos obligatorios y sus tipos
    if (
      typeof nombre !== 'string' ||
      typeof email !== 'string' ||
      typeof password !== 'string' ||
      !nombre.trim() ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message: 'Nombre, correo electrónico y contraseña son obligatorios y deben tener un formato válido'
      });
    }

    // 3. Normalizar los datos
    const nombreNormalizado = nombre.trim();
    const emailNormalizado = email.trim().toLowerCase();
    // Validar que el nombre contenga al menos una letra
    if (!/\p{L}/u.test(nombreNormalizado)) {
      return res.status(400).json({
      success: false,
      message: 'El nombre debe contener al menos una letra'
      });
    }

    const telefonoNormalizado =
      typeof telefono === 'string' && telefono.trim()
        ? telefono.trim()
        : null;

    // 4. Validar el formato del correo electrónico
    if (!emailRegex.test(emailNormalizado)) {
      return res.status(400).json({
        success: false,
        message: 'El formato del correo electrónico no es válido'
      });
    }

    // 5. Validar el teléfono cuando se proporciona
    if (telefono !== undefined && telefono !== null &&
        typeof telefono !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'El teléfono debe ser un texto válido'
      });
    }

    // 6. Validar la longitud de la contraseña
    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: 'La contraseña debe tener al menos 8 caracteres'
      });
    }

    // 7. Comprobar si el correo ya está registrado
    const [existingUsers] = await db.query(
      'SELECT id_usuario FROM usuarios WHERE email = ?',
      [emailNormalizado]
    );

    if (existingUsers.length > 0) {
      return res.status(409).json({
        success: false,
        message: 'El correo electrónico ya está registrado'
      });
    }

    // 8. Generar el hash de la contraseña
    const passwordHash = await bcrypt.hash(password, 10);

    // 9. Registrar el usuario con rol Cliente por defecto
    const [result] = await db.query(
      `INSERT INTO usuarios
       (nombre, email, telefono, password_hash, id_rol)
       VALUES (?, ?, ?, ?, ?)`,
      [
        nombreNormalizado,
        emailNormalizado,
        telefonoNormalizado,
        passwordHash,
        3
      ]
    );

    // 10. Responder confirmando el registro
    return res.status(201).json({
      success: true,
      message: 'Usuario registrado correctamente',
      data: {
        id_usuario: result.insertId,
        nombre: nombreNormalizado,
        email: emailNormalizado,
        id_rol: 3
      }
    });

  } catch (error) {
    console.error('[Auth] Error al registrar usuario:', error.message);

    // Manejar posibles duplicados por solicitudes simultáneas
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({
        success: false,
        message: 'El correo electrónico ya está registrado'
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Error interno al registrar el usuario'
    });
  }
};

// Iniciar sesión de un usuario
exports.login = async (req, res) => {
  try {
    // 1. Obtener las credenciales
    const { email, password } = req.body || {};

    // 2. Validar los campos obligatorios y sus tipos
    if (
      typeof email !== 'string' ||
      typeof password !== 'string' ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message: 'El correo electrónico y la contraseña son obligatorios y deben ser texto'
      });
    }

    // 3. Normalizar y validar el correo electrónico
    const emailNormalizado = email.trim().toLowerCase();

    if (!emailRegex.test(emailNormalizado)) {
      return res.status(400).json({
        success: false,
        message: 'El formato del correo electrónico no es válido'
      });
    }

    // 4. Buscar al usuario en la base de datos
    const [users] = await db.query(
      `SELECT u.id_usuario, u.nombre, u.email,
              u.password_hash, u.id_rol, r.nombre_rol
       FROM usuarios u
       INNER JOIN roles r ON u.id_rol = r.id_rol
       WHERE u.email = ?`,
      [emailNormalizado]
    );

    // 5. Comprobar si el usuario existe
    if (users.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Credenciales incorrectas'
      });
    }

    const user = users[0];

    // 6. Comparar la contraseña con el hash almacenado
    const passwordMatch = await bcrypt.compare(
      password,
      user.password_hash
    );

    if (!passwordMatch) {
      return res.status(401).json({
        success: false,
        message: 'Credenciales incorrectas'
      });
    }

    // 7. Comprobar que exista la clave secreta JWT
    if (!process.env.JWT_SECRET) {
      throw new Error('JWT_SECRET no está configurada');
    }

    // 8. Generar el token JWT
    const token = jwt.sign(
      {
        id_usuario: user.id_usuario,
        id_rol: user.id_rol
      },
      process.env.JWT_SECRET,
      {
        expiresIn: '1h'
      }
    );

    // 9. Devolver la respuesta sin exponer el hash
    return res.status(200).json({
      success: true,
      message: 'Inicio de sesión exitoso',
      data: {
        id_usuario: user.id_usuario,
        nombre: user.nombre,
        email: user.email,
        rol: user.nombre_rol,
        token
      }
    });

  } catch (error) {
    console.error('[Auth] Error al iniciar sesión:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Error interno al iniciar sesión'
    });
  }
};