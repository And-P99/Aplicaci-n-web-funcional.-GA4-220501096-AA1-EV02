// Importamos React y los hooks necesarios desde la biblioteca
import React, { useState, useEffect } from "react";

/**
 * Componente UserForm
 * -----------------------
 * Este componente se utiliza para crear o editar usuarios desde la API.
 * Se renderiza solo si la pestaña de Usuarios está activa.
 *
 * Props:
 *  - userToEdit: objeto con los datos del usuario a editar (puede ser null)
 *  - onSaveComplete: función callback que se ejecuta cuando se guarda correctamente
 *  - isActive: indica si la subpestaña de Usuarios está activa
 */
function UserForm({ userToEdit, onSaveComplete, isActive }) {

  // -------------------- HOOKS SIEMPRE AL INICIO --------------------
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // -------------------- EFECTO DE SINCRONIZACIÓN --------------------
  useEffect(() => {
    if (userToEdit) {
      setName(userToEdit.name);
      setEmail(userToEdit.email);
      setPassword(userToEdit.password);
    } else {
      setName("");
      setEmail("");
      setPassword("");
    }
  }, [userToEdit]);

  // -------------------- MANEJO DEL ENVÍO --------------------
  const handleSubmit = (e) => {
    e.preventDefault();
    const newUser = { name, email, password };
    const method = userToEdit ? "PUT" : "POST";
    const url = userToEdit
      ? `http://localhost:3000/api/usuarios/${userToEdit._id}`
      : "http://localhost:3000/api/usuarios";

    fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newUser),
    })
      .then((res) => res.json())
      .then((data) => {
        const nombreMostrar = data.name || name;
        alert(userToEdit
          ? `Usuario ${nombreMostrar} actualizado`
          : `Usuario ${nombreMostrar} creado`
        );

        setName("");
        setEmail("");
        setPassword("");
        onSaveComplete();
      })
      .catch((err) => console.error("Error:", err));
  };

  // -------------------- RENDERIZADO --------------------
  // Solo mostramos el formulario si isActive = true
  if (!isActive) return <></>;

  return (
    <form onSubmit={handleSubmit} className="tab-content">
      <h2>{userToEdit ? "Editar Usuario" : "Agregar Usuario"}</h2>

      <input
        type="text"
        placeholder="Nombre"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <button type="submit">
        {userToEdit ? "Actualizar" : "Guardar"}
      </button>
    </form>
  );
}

// Exportamos el componente
export default UserForm;