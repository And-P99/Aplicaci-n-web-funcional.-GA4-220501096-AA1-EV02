/**
 * Controlador de servicios
 *
 * Este módulo define las funciones (métodos) que permiten gestionar servicios
 * mediante operaciones CRUD (Crear, Leer, Actualizar, Eliminar).
 */

const Servicio = require('../models/servicios'); // Importamos el modelo
const servicioCtrl = {}; // Creamos el objeto controlador

/**
 * Obtener todos los servicios.
 * Método: GET
 * Ruta: /api/servicios
 */
servicioCtrl.getServicios = async (req, res) => {
    const servicios = await Servicio.find();
    res.json(servicios);
};

/**
 * Crear un nuevo servicio.
 * Método: POST
 * Ruta: /api/servicios
 */
servicioCtrl.createServicios = async (req, res) => {
    try {
        // Eliminar _id vacío si viene desde el frontend
        if (req.body._id === '') {
            delete req.body._id;
        }

        const servicio = new Servicio(req.body);
        await servicio.save();
        res.status(201).json(servicio);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

/**
 * Obtener un único servicio por su ID.
 * Método: GET
 * Ruta: /api/servicios/:id
 */
servicioCtrl.getUnicoServicio = async (req, res) => {
    const servicioUnico = await Servicio.findById(req.params.id);
    res.json(servicioUnico);
};

/**
 * Actualizar un servicio por su ID.
 * Método: PUT
 * Ruta: /api/servicios/:id
 */
servicioCtrl.editarServicio = async (req, res) => {
    const { id } = req.params;

    const servicioEditado = {
        name: req.body.name,
        description: req.body.description,
        price: req.body.price,
        duration: req.body.duration
    };

    await Servicio.findByIdAndUpdate(
        id,
        { $set: servicioEditado },
        { new: true }
    );

    res.json({ status: 'Servicio Actualizado' });
};

/**
 * Eliminar un servicio por su ID.
 * Método: DELETE
 * Ruta: /api/servicios/:id
 */
servicioCtrl.eliminarServicio = async (req, res) => {
    await Servicio.findByIdAndDelete(req.params.id);
    res.json({ status: 'Servicio Eliminado' });
};

module.exports = servicioCtrl;