
const express = require('express');
const router = express.Router();

const authController = require('../controllers/auth.controller');

// Endpoint para registrar usuarios
router.post('/register', authController.register);
// Endpoint para iniciar sesión
router.post('/login', authController.login);

module.exports = router;