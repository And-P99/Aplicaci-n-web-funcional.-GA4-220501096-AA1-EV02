/**
 * Controlador de productos
 *
 * Este módulo define las funciones (métodos) que permiten gestionar productos
 * mediante operaciones CRUD (Crear, Leer, Actualizar, Eliminar).
 */

const Producto = require('../models/productos'); // Importamos el modelo
const productoCtrl = {}; // Creamos el objeto controlador

/**
 * Obtener todos los productos.
 * Método: GET
 * Ruta: /api/productos
 */
productoCtrl.getProductos = async (req, res) => {
    const productos = await Producto.find();
    res.json(productos);
};

/**
 * Crear un nuevo producto.
 * Método: POST
 * Ruta: /api/productos
 */
productoCtrl.createProductos = async (req, res) => {
    try {
        // Eliminar _id vacío si viene desde el frontend
        if (req.body._id === '') {
            delete req.body._id;
        }

        const producto = new Producto(req.body);
        await producto.save();
        res.status(201).json(producto);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

/**
 * Obtener un único producto por su ID.
 * Método: GET
 * Ruta: /api/productos/:id
 */
productoCtrl.getUnicoProducto = async (req, res) => {
    const productoUnico = await Producto.findById(req.params.id);
    res.json(productoUnico);
};

/**
 * Actualizar un producto por su ID.
 * Método: PUT
 * Ruta: /api/productos/:id
 */
productoCtrl.editarProducto = async (req, res) => {
    const { id } = req.params;

    const productoEditado = {
        name: req.body.name,
        description: req.body.description,
        price: req.body.price,
        stock: req.body.stock
    };

    await Producto.findByIdAndUpdate(
        id,
        { $set: productoEditado },
        { new: true }
    );

    res.json({ status: 'Producto Actualizado' });
};

/**
 * Eliminar un producto por su ID.
 * Método: DELETE
 * Ruta: /api/productos/:id
 */
productoCtrl.eliminarProducto = async (req, res) => {
    await Producto.findByIdAndDelete(req.params.id);
    res.json({ status: 'Producto Eliminado' });
};

module.exports = productoCtrl;