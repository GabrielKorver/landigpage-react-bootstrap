import imgLogo from "../../assets/logo_branco.png";

const Header = () => {
  return (
    <div>
      <header>
        <nav
          className="navbar navbar-expand-md py-3 header-navbar fixed-top"
          style={{
            background: "linear-gradient(90deg,#133d55 0%, #133d55 60%)",
            boxShadow: "0 6px 18px rgba(19,61,85,0.12)",
          }}
        >
          <style>{`
            .header-navbar .nav-link{
              transition: color .18s ease, transform .18s ease;
            }
            .header-navbar .nav-link:hover{
              color: #92e5f7 !important;
              transform: translateY(-3px);
            }
            .header-navbar .btn{
              transition: background-color .18s ease, transform .18s ease, box-shadow .18s ease;
            }
            .header-navbar .btn:hover{
              background-color: #59a5d7 !important;
              color: #ffffff !important;
              transform: translateY(-3px);
              box-shadow: 0 8px 20px rgba(19,61,85,0.14);
            }
          `}</style>

          <div className="container">
            <img src={imgLogo} alt="icon-logo" height="80" className="me-3" />

            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div
              className="collapse navbar-collapse"
              id="navbarSupportedContent"
            >
              <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-center">
                <li className="nav-item">
                  <a className="nav-link text-white" href="#sobre">
                    Sobre Nós
                  </a>
                </li>

                <li className="nav-item">
                  <a className="nav-link text-white" href="#steps">
                    Serviços
                  </a>
                </li>

                <li className="nav-item">
                  <a className="nav-link text-white" href="#parceiros">
                    Parceiros
                  </a>
                </li>

                <li className="nav-item">
                  <a className="nav-link text-white" href="#contato">
                    Contatos
                  </a>
                </li>

                <li className="nav-item ms-3">
                  <a
                    className="btn text-white"
                    href="https://wa.me/5511951594482"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      backgroundColor: "#386fa5",
                      borderColor: "#386fa5",
                    }}
                  >
                    Contratar
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </header>
    </div>
  );
};

export default Header;
