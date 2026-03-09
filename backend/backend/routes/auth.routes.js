const express = require('express');
const router = express.Router();

// Importamos las funciones del controlador de autenticación
const { registrar, login } = require('../controllers/auth.controller');

// Endpoint para registrar un usuario
// POST http://localhost:3000/api/auth/register
router.post('/register', registrar);

// Endpoint para login
// POST http://localhost:3000/api/auth/login
router.post('/login', login);

module.exports = router;