// Importamos React
import React from "react";

/**
 * Componente ServiceList
 * -----------------------
 * Muestra la lista de servicios obtenidos desde el componente padre (App).
 * Permite eliminar servicios y seleccionar uno para editar.
 *
 * Props:
 *  - services: arreglo con los servicios
 *  - onEdit: función que recibe el servicio a editar
 *  - onDeleted: función para recargar la lista después de eliminar
 *  - isActive: indica si la subpestaña de servicios/productos está activa
 */
function ServiceList({ services, onEdit, onDeleted, isActive }) {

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
    if (!window.confirm("¿Seguro que deseas eliminar este servicio?")) return;

    fetch(`http://localhost:3000/api/servicios/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then(() => {
        alert("Servicio eliminado");
        onDeleted();
      })
      .catch((err) => console.error("Error al eliminar:", err));
  };

  // -------------------- RENDER --------------------
  return (
    <div className="tab-content">

      <h2>Lista de Servicios</h2>

      {services.length === 0 ? (
        <p>No hay servicios registrados.</p>
      ) : (

        <table border="1" cellPadding="5">

          <thead>
            <tr>
              <th>Nombre</th>
              <th>Descripción</th>
              <th>Precio</th>
              <th>Duración (min)</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>

            {services.map((service) => (

              <tr key={service._id}>
                <td>{service.name}</td>
                <td>{service.description}</td>
                <td>{formatCurrency(service.price)}</td>
                <td>{service.duration}</td>

                <td>
                  <button onClick={() => onEdit(service)}>
                    Editar
                  </button>

                  <button
                    onClick={() => handleDelete(service._id)}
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

export default ServiceList;