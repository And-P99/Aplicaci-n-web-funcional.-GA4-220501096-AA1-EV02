/**
 * Módulo de rutas para la entidad Servicio.
 *
 * Utilizamos el módulo `express` para crear un enrutador que define las rutas
 * del backend relacionadas con los servicios. Estas rutas serán consumidas
 * desde el cliente (por ejemplo, Angular).
 */

const express = require('express');
const router = express.Router();

// Importamos el controlador que contiene la lógica de negocio
const servicioCtrl = require('../controllers/servicios.controller');

/**
 * Rutas disponibles para el recurso servicio.
 */

// Obtener todos los servicios
// GET http://localhost:3000/api/servicios
router.get('/', servicioCtrl.getServicios);

// Crear un nuevo servicio
// POST http://localhost:3000/api/servicios
router.post('/', servicioCtrl.createServicios);

// Obtener un servicio por su ID
// GET http://localhost:3000/api/servicios/:id
router.get('/:id', servicioCtrl.getUnicoServicio);

// Actualizar un servicio por su ID
// PUT http://localhost:3000/api/servicios/:id
router.put('/:id', servicioCtrl.editarServicio);

// Eliminar un servicio por su ID
// DELETE http://localhost:3000/api/servicios/:id
router.delete('/:id', servicioCtrl.eliminarServicio);

// Exportamos el enrutador para ser usado en index.js
module.exports = router;