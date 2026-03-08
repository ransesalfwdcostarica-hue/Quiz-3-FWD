import React, { useEffect, useState } from 'react'
import ServiceProductos from '../services/ServiceProductos'

function MainProducts() {
    const [productos, setProductos] = useState([]);

    const cargarProductos = async () => {
        const data = await ServiceProductos.getProductos();
        setProductos(data);
    };

    useEffect(() => {
        cargarProductos();
    }, []);

    return (
        <div className="container mt-5 fade-in">
            <h1 className="text-center mb-5 display-4" style={{color: "var(--vintage-gold)"}}>Colección Vintage</h1>
            <div className="row">
                {productos.map((producto) => (
                    <div key={producto.id} className="col-md-4 mb-5">
                        <div className="card h-100 card-vintage">
                            <img 
                                src={producto.imagen} 
                                className="card-img-top" 
                                alt={producto.nombre} 
                            />
                            <div className="card-body p-4">
                                <h5 className="card-title fs-3">{producto.nombre}</h5>
                                <p className="card-text text-white">{producto.descripcion}</p>
                                <p className="card-text fw-bold fs-4" style={{color: "var(--vintage-gold)"}}>${producto.precio}</p>
                            </div>
                            <div className="card-footer bg-transparent border-0 pb-4 px-4">
                                <button className="btn btn-vintage w-100 py-2">Detalles</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            {productos.length === 0 && (
                <p className="text-center py-5 fs-4">Nuestra colección se está actualizando. Vuelve pronto.</p>
            )}
        </div>
    )

}

export default MainProducts
