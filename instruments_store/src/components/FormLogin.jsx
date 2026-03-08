import React from 'react'
import { useState } from 'react'
import ServiceUsuarios from '../services/ServiceUsuarios'
import Swal from 'sweetalert2'
import { useNavigate } from 'react-router-dom'

function FormLogin() {

    const [correoElectronico, setCorreoElectronico] = useState('')
    const [contraseña, setContraseña] = useState('')
    const [usuarioLogueado, setUsuarioLogueado] = useState(null)
    const [mensaje, setMensaje] = useState("");
    const navigate = useNavigate();

    const iniciarSesion = async (e) => {

        const usuario = await ServiceUsuarios.getUsuarios();

        const usuarioEncontrado = usuario.find(
            u => u.correoElectronico === correoElectronico && u.contraseña === contraseña
        )
        // Si encontramos el usuario
        if (usuarioEncontrado) {

            // Guardamos el usuario en el estado
            setUsuarioLogueado(usuarioEncontrado);

            // Mostramos mensaje
            setMensaje("Inicio de sesión exitoso");

            console.log("Usuario logueado:", usuarioEncontrado);

            Swal.fire({
                title: "Inicio de sesión exitoso",
                text: "Bienvenido " + usuarioEncontrado.nombreUsuario,
                icon: "success",
                timer: 2000,
                showConfirmButton: false
            });

        } else {

            setMensaje("Correo o contraseña incorrectos");

            Swal.fire({
                title: "Error",
                text: "Correo o contraseña incorrectos",
                icon: "error"
            });
        }
    };

    const cerrarSesion = () => {
        setUsuarioLogueado(null);
    };

    

    return (
        <div className="container py-5 mt-5">
            {!usuarioLogueado ? (
                <div className="form-container-vintage fade-in mx-auto" style={{maxWidth: "500px"}}>
                    <h1 className="text-center mb-4" style={{color: "var(--vintage-black)"}}>Identificarse</h1>

                    <div className="mb-3">
                        <label className="form-label fw-bold">Email</label>
                        <input
                            type="text"
                            className="form-control form-control-vintage"
                            placeholder="tu@correo.com"
                            value={correoElectronico}
                            onChange={(e) => setCorreoElectronico(e.target.value)}
                        />
                    </div>

                    <div className="mb-4">
                        <label className="form-label fw-bold">Clave</label>
                        <input
                            type="password"
                            className="form-control form-control-vintage"
                            placeholder="••••••••"
                            value={contraseña}
                            onChange={(e) => setContraseña(e.target.value)}
                        />
                    </div>

                    <button className="btn btn-vintage w-100 py-2 fs-5" onClick={iniciarSesion}>
                        Entrar
                    </button>
                    
                    <p className="text-center mt-4 text-muted">
                        ¿Nuevo en la tienda? <a href="/register" className="fw-bold" style={{color: "var(--vintage-gold)"}}>Crea una cuenta</a>
                    </p>
                </div>

            ) : (

                <div className="form-container-vintage text-center fade-in mx-auto" style={{maxWidth: "500px"}}>
                    <h1 className="mb-4" style={{color: "var(--vintage-black)"}}>Hola, {usuarioLogueado.nombreUsuario}</h1>

                    <div className="mb-4 text-start p-4" style={{backgroundColor: "rgba(0,0,0,0.03)", borderRadius: "10px", border: "1px dashed var(--vintage-gold)"}}>
                        <p className="mb-2"><strong>Cuenta:</strong> {usuarioLogueado.correoElectronico}</p>
                        <p className="mb-0"><strong>Nivel:</strong> <span className="badge px-3 py-2" style={{backgroundColor: "var(--vintage-black)", color: "var(--vintage-gold)"}}>{usuarioLogueado.rol}</span></p>
                    </div>

                    {usuarioLogueado.rol === "admin" && (
                        <button className="btn btn-outline-dark w-100 mb-3 py-2 fw-bold" onClick={() => navigate("/admin")}>
                            Panel de Control
                        </button>
                    )}

                    <button className="btn btn-vintage w-100 py-2" onClick={cerrarSesion}>
                        Cerrar Sesión
                    </button>
                </div>
            )}
        </div>
    )


}

export default FormLogin