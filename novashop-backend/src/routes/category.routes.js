const express = require('express');
const router = express.Router();

// Importar controlador y middleware
const categoryController = require('../controllers/category.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const authorizeRoles = require('../middlewares/role.middleware');

// Proteger las rutas de categorías
router.use(authMiddleware);

// Consultar categorías (todos los roles autenticados)
router.get('/', authorizeRoles(1, 2, 3), categoryController.getCategories);

module.exports = router;