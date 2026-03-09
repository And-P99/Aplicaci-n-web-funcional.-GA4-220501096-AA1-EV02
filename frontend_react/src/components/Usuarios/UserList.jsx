// Importamos React
import React from "react";

/**
 * Componente UserList
 * -----------------------
 * Muestra la lista de usuarios obtenidos desde el componente padre (App).
 * Solo se renderiza si la subpestaña de Usuarios está activa.
 *
 * Props:
 *  - users: arreglo con los usuarios a mostrar
 *  - onEdit: función callback que recibe el usuario seleccionado para editar
 *  - onDeleted: función callback que se ejecuta después de eliminar, para refrescar la lista
 *  - isActive: indica si la subpestaña de Usuarios está activa
 */
function UserList({ users, onEdit, onDeleted, isActive }) {

  // -------------------- SOLO RENDERIZAR SI ESTÁ ACTIVA --------------------
  if (!isActive) return null;

  // -------------------- FUNCIÓN ELIMINAR --------------------
  const handleDelete = (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este usuario?")) return;

    fetch(`http://localhost:3000/api/usuarios/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then(() => {
        alert("Usuario eliminado");
        onDeleted();
      })
      .catch((err) => console.error("Error al eliminar:", err));
  };

  // -------------------- RENDERIZADO --------------------
  return (
    <div className="tab-content">
      <h2>Lista de Usuarios</h2>

      {users.length === 0 ? (
        <p>No hay usuarios registrados.</p>
      ) : (
        <table border="1" cellPadding="5">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Email</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  <button onClick={() => onEdit(user)}>Editar</button>
                  <button
                    onClick={() => handleDelete(user._id)}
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

// Exportamos el componente
export default UserList;