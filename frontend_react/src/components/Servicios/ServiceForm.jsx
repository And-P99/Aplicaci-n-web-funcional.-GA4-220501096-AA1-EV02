// Importamos React y los hooks necesarios
import React, { useState, useEffect } from "react";

/**
 * Componente ServiceForm
 * -----------------------
 * Este componente permite crear o editar servicios desde la API.
 *
 * Props:
 *  - serviceToEdit: servicio seleccionado para editar
 *  - onSaveComplete: función que se ejecuta cuando se guarda correctamente
 *  - isActive: indica si la subpestaña de servicios/productos está activa
 */
function ServiceForm({ serviceToEdit, onSaveComplete, isActive }) {

  // -------------------- HOOKS SIEMPRE AL INICIO --------------------
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [duration, setDuration] = useState("");

  // -------------------- EFECTO PARA EDITAR --------------------
  useEffect(() => {
    if (serviceToEdit) {
      setName(serviceToEdit.name);
      setDescription(serviceToEdit.description);
      setPrice(serviceToEdit.price);
      setDuration(serviceToEdit.duration);
    } else {
      setName("");
      setDescription("");
      setPrice("");
      setDuration("");
    }
  }, [serviceToEdit]);

  // -------------------- ENVIAR FORMULARIO --------------------
  const handleSubmit = (e) => {
    e.preventDefault();

    const newService = { name, description, price, duration };
    const method = serviceToEdit ? "PUT" : "POST";
    const url = serviceToEdit
      ? `http://localhost:3000/api/servicios/${serviceToEdit._id}`
      : "http://localhost:3000/api/servicios";

    fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newService),
    })
      .then((res) => res.json())
      .then((data) => {
        const nombreMostrar = data.name || name;
        alert(
          serviceToEdit
            ? `Servicio ${nombreMostrar} actualizado`
            : `Servicio ${nombreMostrar} creado`
        );

        // Limpiar formulario
        setName("");
        setDescription("");
        setPrice("");
        setDuration("");
        onSaveComplete();
      })
      .catch((err) => console.error("Error:", err));
  };

  // -------------------- RENDER --------------------
  // Solo mostramos el formulario si isActive = true
  if (!isActive) return <></>;

  return (
    <form onSubmit={handleSubmit} className="tab-content">
      <h2>{serviceToEdit ? "Editar Servicio" : "Agregar Servicio"}</h2>

      <input
        type="text"
        placeholder="Nombre del servicio"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Descripción"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Precio ($)"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Duración (minutos)"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
        required
      />

      <button type="submit">
        {serviceToEdit ? "Actualizar" : "Guardar"}
      </button>
    </form>
  );
}

export default ServiceForm;