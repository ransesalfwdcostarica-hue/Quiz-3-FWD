import React, { useEffect, useState } from 'react'
import ServiceUsuarios from '../services/ServiceUsuarios'
import ServiceProductos from '../services/ServiceProductos'

function TablaAdmin() {

    const [usuarios, setUsuarios] = useState([]);
    const [productos, setProductos] = useState([]);
    const [vista, setVista] = useState("usuarios"); // "usuarios" o "productos"

    // Estados para el formulario de productos
    const [nombre, setNombre] = useState("");
    const [precio, setPrecio] = useState("");
    const [imagen, setImagen] = useState("");
    const [descripcion, setDescripcion] = useState("");

    const cargarUsuarios = async () => {
        const data = await ServiceUsuarios.getUsuarios();
        setUsuarios(data);
    };

    const cargarProductos = async () => {
        const data = await ServiceProductos.getProductos();
        setProductos(data);
    };

    useEffect(() => {
        cargarUsuarios()
        cargarProductos()
    }, [])

    const eliminarUsuario = async (id) => {
        await ServiceUsuarios.deleteUsuarios(id)
        cargarUsuarios()
    }

    const cambiarRol = async (id, rolActual) => {
        const nuevoRol = rolActual === "admin" ? "cliente" : "admin"
        await ServiceUsuarios.patchUsuarios(id, nuevoRol)
        cargarUsuarios()
    }

    const agregarProducto = async (e) => {
        e.preventDefault();
        const nuevoProducto = {
            nombre,
            precio,
            imagen,
            descripcion
        };
        await ServiceProductos.postProductos(nuevoProducto);
        setNombre("");
        setPrecio("");
        setImagen("");
        setDescripcion("");
        cargarProductos();
    };

    const eliminarProducto = async (id) => {
        await ServiceProductos.deleteProductos(id);
        cargarProductos();
    };

    return (
        <div className="container py-5 mt-4 fade-in">
            <h1 className="text-center mb-5 display-4" style={{color: "var(--vintage-black)"}}>Archivos de la Tienda</h1>

            <div className="admin-nav d-flex justify-content-center gap-3 mb-5">
                <button 
                    className={vista === "usuarios" ? "btn btn-vintage btn-lg" : "btn btn-outline-dark btn-lg"} 
                    style={{borderRadius: "30px"}}
                    onClick={() => setVista("usuarios")}
                >
                    Usuarios
                </button>
                <button 
                    className={vista === "productos" ? "btn btn-vintage btn-lg" : "btn btn-outline-dark btn-lg"} 
                    style={{borderRadius: "30px"}}
                    onClick={() => setVista("productos")}
                >
                    Inventario
                </button>
            </div>

            {vista === "usuarios" ? (
                <div className="table-vintage shadow-lg">
                    <table className="table table-hover mb-0">
                        <thead style={{backgroundColor: "var(--vintage-black)", color: "var(--vintage-gold)"}}>
                            <tr>
                                <th className="border-0 px-4">Nombre</th>
                                <th className="border-0 px-4">Correo</th>
                                <th className="border-0 px-4">Rol</th>
                                <th className="border-0 px-4 text-end">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {usuarios.map((usuario) => (
                                <tr key={usuario.id}>
                                    <td className="px-4">{usuario.nombreUsuario}</td>
                                    <td className="px-4 text-muted">{usuario.correoElectronico}</td>
                                    <td className="px-4"><span className="badge px-3 py-2" style={{backgroundColor: "var(--vintage-gold)", color: "var(--vintage-black)"}}>{usuario.rol}</span></td>
                                    <td className="px-4 text-end">
                                        <button className="btn btn-sm btn-outline-dark me-2" onClick={() => cambiarRol(usuario.id, usuario.rol)}>
                                            Rol
                                        </button>
                                        <button className="btn btn-sm btn-danger px-3" onClick={() => eliminarUsuario(usuario.id)}>
                                            X
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="fade-in">
                    <div className="form-container-vintage mb-5 mx-auto" style={{maxWidth: "800px"}}>
                        <h3 className="mb-4" style={{fontFamily: "'Playfair Display', serif"}}>Registrar Nuevo Artículo</h3>
                        <form onSubmit={agregarProducto} className="row g-4">
                            <div className="col-md-8">
                                <label className="form-label fw-bold">Nombre</label>
                                <input 
                                    type="text" 
                                    className="form-control form-control-vintage"
                                    placeholder="Nombre del artículo" 
                                    value={nombre} 
                                    onChange={(e) => setNombre(e.target.value)} 
                                    required 
                                />
                            </div>
                            <div className="col-md-4">
                                <label className="form-label fw-bold">Precio ($)</label>
                                <input 
                                    type="number" 
                                    className="form-control form-control-vintage"
                                    placeholder="0.00" 
                                    value={precio} 
                                    onChange={(e) => setPrecio(e.target.value)} 
                                    required 
                                />
                            </div>
                            <div className="col-12">
                                <label className="form-label fw-bold">Imagen (URL)</label>
                                <input 
                                    type="text" 
                                    className="form-control form-control-vintage"
                                    placeholder="https://..." 
                                    value={imagen} 
                                    onChange={(e) => setImagen(e.target.value)} 
                                    required 
                                />
                            </div>
                            <div className="col-12">
                                <label className="form-label fw-bold">Descripción</label>
                                <textarea 
                                    className="form-control form-control-vintage"
                                    placeholder="Detalles sobre el artículo..." 
                                    rows="3"
                                    value={descripcion} 
                                    onChange={(e) => setDescripcion(e.target.value)} 
                                    required 
                                />
                            </div>
                            <div className="col-12 mt-4">
                                <button type="submit" className="btn btn-vintage w-100 py-3 fs-5">Añadir al Inventario</button>
                            </div>
                        </form>
                    </div>

                    <div className="table-vintage shadow-lg">
                        <table className="table table-hover mb-0">
                            <thead style={{backgroundColor: "var(--vintage-black)", color: "var(--vintage-gold)"}}>
                                <tr>
                                    <th className="border-0 px-4">Artículo</th>
                                    <th className="border-0 px-4">Precio</th>
                                    <th className="border-0 px-4">Vista</th>
                                    <th className="border-0 px-4 text-end">Eliminar</th>
                                </tr>
                            </thead>
                            <tbody>
                                {productos.map((producto) => (
                                    <tr key={producto.id}>
                                        <td className="px-4 fw-bold">{producto.nombre}</td>
                                        <td className="px-4 text-muted">${producto.precio}</td>
                                        <td className="px-4">
                                            <img src={producto.imagen} alt={producto.nombre} style={{width: "50px", height: "50px", objectFit: "cover", borderRadius: "8px", border: "1px solid #ddd"}} />
                                        </td>
                                        <td className="px-4 text-end">
                                            <button className="btn btn-danger btn-sm px-3" onClick={() => eliminarProducto(producto.id)}>
                                                X
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    )

}

export default TablaAdmin