const Contacts = () => {
  const buttonStyle = {
    backgroundColor: "#133D55",
    borderColor: "#133D55",
    color: "#fff",
    transition: "all 0.3s ease",
    cursor: "pointer",
  };

  const handleButtonHover = (e, isHover) => {
    if (isHover) {
      e.currentTarget.style.backgroundColor = "#0f2842";
      e.currentTarget.style.transform = "translateY(-3px)";
      e.currentTarget.style.boxShadow = "0 8px 20px rgba(19, 61, 85, 0.25)";
    } else {
      e.currentTarget.style.backgroundColor = "#133D55";
      e.currentTarget.style.transform = "translateY(0)";
      e.currentTarget.style.boxShadow = "none";
    }
  };

  return (
    <div>
      <section
        id="contato"
        className="py-5"
        style={{
          background: "linear-gradient(180deg,#92e5f7 0%, #ffffff 100%)",
          borderRadius: "25% 25% 0% 0%",
        }}
      >
        <div className="container">
          <div className="row mb-3">
            <h1 className="text-center" style={{ color: "#133d55" }}>
              Nossos Contatos:
            </h1>
          </div>

          <div className="row">
            <div className="col-sm-12 col-md-6">
              <div className="card my-3 shadow-sm border-0">
                <div className="card-body">
                  <h3 className="card-title" style={{ color: "#133d55" }}>
                    Telefone
                  </h3>
                  <p
                    className="text-center fs-5"
                    style={{ color: "#133d55", fontWeight: "bold" }}
                  >
                    +55 (11) 99999-9999
                  </p>
                  <p style={{ color: "#386fa5", textAlign: "center" }}>
                    Disponível de segunda a sexta, 9h às 18h
                  </p>
                  <div className="d-flex justify-content-center mt-3">
                    <a
                      href="https://wa.me/5511951594482"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn"
                      style={buttonStyle}
                      onMouseEnter={(e) => handleButtonHover(e, true)}
                      onMouseLeave={(e) => handleButtonHover(e, false)}
                    >
                      Chamar
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-sm-12 col-md-6">
              <div className="card my-3 shadow-sm border-0">
                <div className="card-body">
                  <h3 className="card-title" style={{ color: "#133d55" }}>
                    Email
                  </h3>
                  <p
                    className="text-center fs-5"
                    style={{ color: "#133d55", fontWeight: "bold" }}
                  >
                    contato@empresa.com
                  </p>
                  <p style={{ color: "#386fa5", textAlign: "center" }}>
                    Respondemos em até 24 horas
                  </p>
                  <div className="d-flex justify-content-center mt-3">
                    <button
                      className="btn"
                      style={buttonStyle}
                      onMouseEnter={(e) => handleButtonHover(e, true)}
                      onMouseLeave={(e) => handleButtonHover(e, false)}
                    >
                      Enviar Email
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contacts;
