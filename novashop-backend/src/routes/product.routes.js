const express = require('express');
const router = express.Router();

// Importar controladores
const productController = require('../controllers/product.controller');

// Importar middlewares
const authMiddleware = require('../middlewares/auth.middleware');
const authorizeRoles = require('../middlewares/role.middleware');

// Primero comprobar que el usuario esté autenticado
router.use(authMiddleware);

// Consultar productos: Administrador y Vendedor
router.get('/', authorizeRoles(1, 2), productController.getProducts);

// Crear productos: Administrador y Vendedor
router.post('/', authorizeRoles(1, 2), productController.createProduct);

// Modificar productos: Administrador y Vendedor
router.put('/:id', authorizeRoles(1, 2), productController.updateProduct);

// Eliminar productos: únicamente Administrador
router.delete('/:id', authorizeRoles(1), productController.deleteProduct);

module.exports = router;