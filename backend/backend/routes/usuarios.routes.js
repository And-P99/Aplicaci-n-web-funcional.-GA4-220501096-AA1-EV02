/**
 * Módulo de rutas para la entidad Empleado.
 * 
 * Utilizamos el módulo `express` para crear un enrutador que define las rutas
 * del backend relacionadas con los empleados. Estas rutas serán consumidas 
 * desde el cliente (por ejemplo, Angular).
 */

// Importamos express para usar su Router
const express = require('express');
const router = express.Router();

// Importamos el controlador que contiene la lógica de negocio
const usuarioCtrl = require('../controllers/usuarios.controller');

/**
 * Rutas disponibles para el recurso usuario.
 * Cada una se asocia con una función definida en el controlador correspondiente.
 */

// Obtener todos los usuarios
// GET http://localhost:3000/api/usuarios
router.get('/', usuarioCtrl.getUsuarios);

// Crear un nuevo usuario
// POST http://localhost:3000/api/usuarios
router.post('/', usuarioCtrl.createUsuarios);

// Obtener un usuario por su ID
// GET http://localhost:3000/api/usuarios/:id
router.get('/:id', usuarioCtrl.getUnicoUsuario);

// Actualizar un usuario por su ID
// PUT http://localhost:3000/api/usuarios/:id
router.put('/:id', usuarioCtrl.editarUsuario);

// Eliminar un usuario por su ID
// DELETE http://localhost:3000/api/usuarios/:id
router.delete('/:id', usuarioCtrl.eliminarUsuario);

// Exportamos el enrutador para ser usado en index.js
module.exports = router;