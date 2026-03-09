/**
 * Módulo de rutas para la entidad Producto.
 *
 * Utilizamos el módulo `express` para crear un enrutador que define las rutas
 * del backend relacionadas con los productos. Estas rutas serán consumidas
 * desde el cliente (por ejemplo, Angular).
 */

const express = require('express');
const router = express.Router();

// Importamos el controlador que contiene la lógica de negocio
const productoCtrl = require('../controllers/productos.controller');

/**
 * Rutas disponibles para el recurso producto.
 */

// Obtener todos los productos
// GET http://localhost:3000/api/productos
router.get('/', productoCtrl.getProductos);

// Crear un nuevo producto
// POST http://localhost:3000/api/productos
router.post('/', productoCtrl.createProductos);

// Obtener un producto por su ID
// GET http://localhost:3000/api/productos/:id
router.get('/:id', productoCtrl.getUnicoProducto);

// Actualizar un producto por su ID
// PUT http://localhost:3000/api/productos/:id
router.put('/:id', productoCtrl.editarProducto);

// Eliminar un producto por su ID
// DELETE http://localhost:3000/api/productos/:id
router.delete('/:id', productoCtrl.eliminarProducto);

// Exportamos el enrutador para ser usado en index.js
module.exports = router;