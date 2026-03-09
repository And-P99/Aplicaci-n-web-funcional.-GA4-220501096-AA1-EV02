/**
 * Modelo de datos para Productos.
 *
 * Este archivo define la estructura que tendrán los documentos de empleados
 * en la base de datos MongoDB, utilizando Mongoose.
 */

const mongoose = require('mongoose');
const { Schema } = mongoose;

/**
 * Definición del esquema de producto.
 * Cada producto tendrá los siguientes campos:
 * - name: nombre del producto (string, requerido)
 * - description: descripción del producto (string, requerido)
 * - price: precio del producto (number, requerido)
 * - stock: cantidad disponible (number, requerido)
 */
const ProductoSchema = new Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    stock: { type: Number, required: true }
});

/**
 * Exportamos el modelo para poder usarlo en otros archivos (controladores, rutas).
 */
module.exports = mongoose.model('Productos', ProductoSchema);