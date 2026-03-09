/**
 * Modelo de datos para Usuarios.
 *
 * Este archivo define la estructura que tendrán los documentos de empleados
 * en la base de datos MongoDB, utilizando Mongoose.
 */

const mongoose = require('mongoose');
const { Schema } = mongoose;

/**
 * Definición del esquema de usuario.
 * Cada usuario tendrá los siguientes campos:
 * - name: nombre del usuario (string, requerido)
 * - email: correo electrónico del usuario (string, requerido y único)
 * - password: contraseña del usuario (string, requerido)
 */
const UsuarioSchema = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }
});

/**
 * Exportamos el modelo para poder usarlo en otros archivos (controladores, rutas).
 */
module.exports = mongoose.model('Usuario', UsuarioSchema);
