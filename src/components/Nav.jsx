
 
function Nav() {
    return (
        <nav className="py-2 navbar navbar-expand-lg bg-success">
            <div className="navegador container glass-orange fondo-navbar">
                <a className=" navbar-brand" href="index.html">Start Rock</a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup"
                    aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse justify-content-end" id="navbarNavAltMarkup">
                    <div className="navbar-nav ">
                        <a className="nav-link active" aria-current="page" href="index.html">Inicio</a>
                        <a className="nav-link" href="contacto.html">Contacto</a>
                    </div>
                </div>
            </div>
        </nav>
    )
}
 
export default Nav