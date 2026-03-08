import React from 'react'

function MainHome() {
    return (
        <div className="hero-vintage text-center">
            <div className="container">
                <h1 className="hero-title-vintage pt-5">The Soul of Sound</h1>
                <p className="lead mb-5 fs-4" style={{maxWidth: "700px", margin: "0 auto"}}>Revive la magia de los clásicos. Instrumentos y vinilos con historia, seleccionados para amantes de la buena música.</p>
                <div className="d-flex justify-content-center gap-3">
                    <button className="btn btn-vintage btn-lg px-5">Ver Catálogo</button>
                    <button className="btn btn-outline-light btn-lg px-5" style={{borderRadius: "30px"}}>Artistas</button>
                </div>
            </div>
        </div>
    )
}

export default MainHome
