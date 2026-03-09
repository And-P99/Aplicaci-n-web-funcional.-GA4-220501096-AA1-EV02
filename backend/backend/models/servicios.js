/**
 * Modelo de datos para Servicios.
 *
 * Este archivo define la estructura que tendrán los documentos de servicios
 * en la base de datos MongoDB, utilizando Mongoose.
 */

const mongoose = require('mongoose');
const { Schema } = mongoose;

/**
 * Definición del esquema de servicio.
 * Cada servicio tendrá los siguientes campos:
 * - name: nombre del servicio (string, requerido)
 * - description: descripción del servicio (string, requerido)
 * - price: precio del servicio (number, requerido)
 * - duration: duración del servicio en minutos (number, requerido)
 */
const ServicioSchema = new Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    duration: { type: Number, required: true }
});

/**
 * Exportamos el modelo para poder usarlo en otros archivos (controladores, rutas).
 */
module.exports = mongoose.model('Servicios', ServicioSchema);