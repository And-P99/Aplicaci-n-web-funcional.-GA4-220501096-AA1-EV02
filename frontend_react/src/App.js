//Importamos React y los hooks necesarios
import React, { useState, useEffect } from "react";

// Importamos los componentes de usuarios
import UserForm from "./components/Usuarios/UserForm";
import UserList from "./components/Usuarios/UserList";

// -------------------- COMPONENTES PRODUCTOS --------------------
import ProductForm from "./components/Productos/ProductForm";
import ProductList from "./components/Productos/ProductList";

// -------------------- COMPONENTES SERVICIOS --------------------
import ServiceForm from "./components/Servicios/ServiceForm";
import ServiceList from "./components/Servicios/ServiceList";

import './App.css';

function App() {
  // -------------------- ESTADO DE PESTAÑA ACTIVA --------------------
  const [activeTab, setActiveTab] = useState("usuarios"); // usuarios | productos_servicios

  // -------------------- USUARIOS --------------------
  const [selectedUser, setSelectedUser] = useState(null);
  const [users, setUsers] = useState([]);

  const fetchUsers = () => {
    fetch("http://localhost:3000/api/usuarios")
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.error("Error:", err));
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleEditUser = (user) => { setSelectedUser(user); };
  const handleSaveUserComplete = () => { setSelectedUser(null); fetchUsers(); };

  // -------------------- PRODUCTOS --------------------
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [products, setProducts] = useState([]);

  const fetchProducts = () => {
    fetch("http://localhost:3000/api/productos")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error("Error:", err));
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleEditProduct = (product) => { setSelectedProduct(product); };
  const handleSaveProductComplete = () => { setSelectedProduct(null); fetchProducts(); };

  // -------------------- SERVICIOS --------------------
  const [selectedService, setSelectedService] = useState(null);
  const [services, setServices] = useState([]);

  const fetchServices = () => {
    fetch("http://localhost:3000/api/servicios")
      .then(res => res.json())
      .then(data => setServices(data))
      .catch(err => console.error("Error:", err));
  };

  useEffect(() => { fetchServices(); }, []);

  const handleEditService = (service) => { setSelectedService(service); };
  const handleSaveServiceComplete = () => { setSelectedService(null); fetchServices(); };

  // -------------------- RENDER --------------------
  return (
    <div className="container-main">
      {/* ==================== MENÚ DE NAVEGACIÓN ==================== */}
      <nav className="navbar">
        <button
          onClick={() => setActiveTab("usuarios")}
          className={activeTab === "usuarios" ? "active" : ""}
        >
          Usuarios
        </button>
        <button
          onClick={() => setActiveTab("productos_servicios")}
          className={activeTab === "productos_servicios" ? "active" : ""}
        >
          Productos / Servicios
        </button>
      </nav>

      {/* ==================== SUBPESTAÑA USUARIOS ==================== */}
      {activeTab === "usuarios" && (
        <div>
          <h1>Gestión de Usuarios</h1>
          <UserForm 
            userToEdit={selectedUser} 
            onSaveComplete={handleSaveUserComplete} 
            isActive={true} 
          />
          <UserList 
            users={users} 
            onEdit={handleEditUser} 
            onDeleted={fetchUsers} 
            isActive={true} 
          />
        </div>
      )}

      {/* ==================== SUBPESTAÑA PRODUCTOS Y SERVICIOS ==================== */}
      {activeTab === "productos_servicios" && (
        <>
          <div>
            <h1>Gestión de Productos</h1>
            <ProductForm 
              productToEdit={selectedProduct} 
              onSaveComplete={handleSaveProductComplete} 
              isActive={true} 
            />
            <ProductList 
              products={products} 
              onEdit={handleEditProduct} 
              onDeleted={fetchProducts} 
              isActive={true} 
            />
          </div>

          <div>
            <h1>Gestión de Servicios</h1>
            <ServiceForm 
              serviceToEdit={selectedService} 
              onSaveComplete={handleSaveServiceComplete} 
              isActive={true} 
            />
            <ServiceList 
              services={services} 
              onEdit={handleEditService} 
              onDeleted={fetchServices} 
              isActive={true} 
            />
          </div>
        </>
      )}
    </div>
  );
}

export default App;