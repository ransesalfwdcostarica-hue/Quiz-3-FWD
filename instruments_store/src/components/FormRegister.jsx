import React from 'react'
import { useState } from 'react'
import ServiceUsuarios from '../services/ServiceUsuarios'
import Swal from 'sweetalert2'



function FormRegister() {

    const [nombreUsuario, setNombreUsuario] = useState('')
    const [correoElectronico, setCorreoElectronico] = useState('')
    const [contraseña, setContraseña] = useState('')
    const [confirmarContraseña, setConfirmarContraseña] = useState('')

    const registrarUsuario = async (e) => {
        e.preventDefault();

        if (contraseña !== confirmarContraseña) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Las contraseñas no coinciden',
            });
            return;
        }

        const nuevoUsuario = {
            nombreUsuario: nombreUsuario,
            correoElectronico: correoElectronico,
            contraseña: contraseña,
            rol: "cliente"
        };

        await ServiceUsuarios.postUsuarios(nuevoUsuario);

        Swal.fire({
            icon: 'success',
            title: 'Usuario registrado correctamente',
            showConfirmButton: false,
            timer: 1500
        });

        // limpiar inputs
        setNombreUsuario("");
        setCorreoElectronico("");
        setContraseña("");
        setConfirmarContraseña("");
    };

    return (
        <div className="container py-5 mt-5">
            <div className="form-container-vintage fade-in mx-auto" style={{maxWidth: "550px"}}>
                <h1 className="text-center mb-4" style={{color: "var(--vintage-black)"}}>Únete al Club</h1>
                
                <div className="row g-3">
                    <div className="col-12">
                        <label className="form-label fw-bold">Nombre de Usuario</label>
                        <input 
                            type="text" 
                            className="form-control form-control-vintage"
                            placeholder='¿Cómo te llamas?' 
                            value={nombreUsuario} 
                            onChange={(e) => setNombreUsuario(e.target.value)} 
                        />
                    </div>

                    <div className="col-12">
                        <label className="form-label fw-bold">Correo Electrónico</label>
                        <input 
                            type="email" 
                            className="form-control form-control-vintage"
                            placeholder='email@ejemplo.com' 
                            value={correoElectronico} 
                            onChange={(e) => setCorreoElectronico(e.target.value)} 
                        />
                    </div>

                    <div className="col-md-6">
                        <label className="form-label fw-bold">Clave</label>
                        <input 
                            type="password" 
                            className="form-control form-control-vintage"
                            placeholder='••••••••' 
                            value={contraseña} 
                            onChange={(e) => setContraseña(e.target.value)} 
                        />
                    </div>

                    <div className="col-md-6">
                        <label className="form-label fw-bold">Repetir Clave</label>
                        <input 
                            type="password" 
                            className="form-control form-control-vintage"
                            placeholder='••••••••' 
                            value={confirmarContraseña} 
                            onChange={(e) => setConfirmarContraseña(e.target.value)} 
                        />
                    </div>
                </div>

                <button className="btn btn-vintage w-100 py-2 fs-5 mt-4" onClick={registrarUsuario}>Crear Cuenta</button>
                
                <p className="text-center mt-4 text-muted">
                    ¿Ya eres miembro? <a href="/login" className="fw-bold" style={{color: "var(--vintage-gold)"}}>Identifícate aquí</a>
                </p>
            </div>
        </div>
    )


}

export default FormRegister