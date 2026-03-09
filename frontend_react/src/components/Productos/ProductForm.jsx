// Importamos React y los hooks necesarios
import React, { useState, useEffect } from "react";

function ProductForm({ productToEdit, onSaveComplete, isActive }) { // agregamos prop isActive

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  useEffect(() => {
    if (productToEdit) {
      setName(productToEdit.name);
      setDescription(productToEdit.description);
      setPrice(productToEdit.price);
      setStock(productToEdit.stock);
    } else {
      setName("");
      setDescription("");
      setPrice("");
      setStock("");
    }
  }, [productToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newProduct = { name, description, price, stock };
    const method = productToEdit ? "PUT" : "POST";
    const url = productToEdit
      ? `http://localhost:3000/api/productos/${productToEdit._id}`
      : "http://localhost:3000/api/productos";

    fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newProduct),
    })
      .then((res) => res.json())
      .then((data) => {
        const nombreMostrar = data.name || name;
        alert(
          productToEdit
            ? `Producto ${nombreMostrar} actualizado`
            : `Producto ${nombreMostrar} creado`
        );
        setName("");
        setDescription("");
        setPrice("");
        setStock("");
        onSaveComplete();
      })
      .catch((err) => console.error("Error:", err));
  };

  // -------------------- RENDER --------------------
  // Solo mostrar si isActive es true (subpestaña activa)
  if (!isActive) return null;

  return (
    <form className="tab-content" onSubmit={handleSubmit}>
      <h2>{productToEdit ? "Editar Producto" : "Agregar Producto"}</h2>

      <input
        type="text"
        placeholder="Nombre del producto"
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
        placeholder="Stock"
        value={stock}
        onChange={(e) => setStock(e.target.value)}
        required
      />

      <button type="submit">
        {productToEdit ? "Actualizar" : "Guardar"}
      </button>
    </form>
  );
}

export default ProductForm;