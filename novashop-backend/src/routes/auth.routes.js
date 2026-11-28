const express = require("express");
const router = express.Router();
const authController = require("../controllers/auth.controller");

// Endpoint para iniciar sesión
router.post("/login", authController.login);

module.exports = router;
