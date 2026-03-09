// Importamos React
import React from "react";

/**
 * Componente ProductList
 * -----------------------
 * Muestra la lista de productos obtenidos desde el componente padre (App).
 * Permite eliminar productos y seleccionar uno para editar.
 *
 * Props:
 *  - products: arreglo con los productos
 *  - onEdit: función que recibe el producto a editar
 *  - onDeleted: función para recargar la lista después de eliminar
 *  - isActive: indica si la subpestaña de productos está activa
 */
function ProductList({ products, onEdit, onDeleted, isActive }) {

  // -------------------- SOLO RENDERIZAR SI ESTÁ ACTIVA --------------------
  if (!isActive) return null;

  // -------------------- FUNCIÓN PARA FORMATEAR PRECIO --------------------
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(amount);
  };

  // -------------------- FUNCIÓN ELIMINAR --------------------
  const handleDelete = (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este producto?")) return;

    fetch(`http://localhost:3000/api/productos/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then(() => {
        alert("Producto eliminado");
        onDeleted();
      })
      .catch((err) => console.error("Error al eliminar:", err));
  };

  // -------------------- RENDER --------------------
  return (
    <div className="tab-content">
      <h2>Lista de Productos</h2>

      {products.length === 0 ? (
        <p>No hay productos registrados.</p>
      ) : (
        <table border="1" cellPadding="5">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Descripción</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {products.map((prod) => (
              <tr key={prod._id}>
                <td>{prod.name}</td>
                <td>{prod.description}</td>
                <td>{formatCurrency(prod.price)}</td>
                <td>{prod.stock}</td>
                <td>
                  <button onClick={() => onEdit(prod)}>
                    Editar
                  </button>
                  <button
                    onClick={() => handleDelete(prod._id)}
                    style={{ marginLeft: "10px" }}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      )}
    </div>
  );
}

export default ProductList;