const Steps = () => {
  const iconStyle = {
    width: "70px",
    height: "70px",
    fontSize: "32px",
    color: "#133d55",
    backgroundColor: "#92e5f7",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 16px",
  };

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
    <section id="steps" className="my-5">
      <div className="container">
        {/* Título */}
        <div className="row">
          <h2
            className="border-bottom pb-3 text-center fw-bold"
            style={{ color: "#133d55" }}
          >
            Nossos principais serviços:
          </h2>
        </div>

        {/* Cards */}
        <div className="row my-4 g-4 align-items-stretch">
          {/* CARD 1 */}
          <div className="col-sm-12 col-md-4">
            <div className="text-center shadow-sm p-4 rounded h-100 d-flex flex-column">
              <i className="bi bi-gear-fill" style={iconStyle}></i>
              <div className="flex-grow-1">
                <h3 className="fs-4 fw-semibold text-primary-emphasis">
                  Automação de Processos
                </h3>

                <p>
                  Reduza custos operacionais e elimine retrabalho com automações
                  que aumentam produtividade, eficiência e controle em toda a
                  operação.
                </p>
              </div>
              <a
                href="https://wa.me/5511951594482"
                target="_blank"
                type="button"
                className="btn mt-3"
                style={buttonStyle}
                onMouseEnter={(e) => handleButtonHover(e, true)}
                onMouseLeave={(e) => handleButtonHover(e, false)}
              >
                Conheça mais
              </a>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="col-sm-12 col-md-4">
            <div className="text-center shadow-sm p-4 rounded h-100 d-flex flex-column">
              <i className="bi bi-bag-fill" style={iconStyle}></i>
              <div className="flex-grow-1">
                <h3 className="fs-4 fw-semibold text-primary-emphasis">
                  Desenvolvimento de E-commerce
                </h3>

                <p>
                  Criamos e-commerces do zero, focados em performance,
                  escalabilidade e conversão, com integrações completas entre
                  loja, pagamentos, logística e sistemas internos.
                </p>
              </div>

              <a
                href="https://wa.me/5511951594482"
                target="_blank"
                type="button"
                className="btn mt-3"
                style={buttonStyle}
                onMouseEnter={(e) => handleButtonHover(e, true)}
                onMouseLeave={(e) => handleButtonHover(e, false)}
              >
                Conheça mais
              </a>
            </div>
          </div>

          {/* CARD 3 */}
          <div className="col-sm-12 col-md-4">
            <div className="text-center shadow-sm p-4 rounded h-100 d-flex flex-column">
              <i className="bi bi-graph-up" style={iconStyle}></i>
              <div className="flex-grow-1">
                <h3 className="fs-4 fw-semibold text-primary-emphasis">
                  Otimização e Evolução de E-commerce
                </h3>

                <p>
                  Aprimoramos lojas virtuais já existentes, melhorando
                  performance, UX, conversão e integrações com ERPs, CRMs e
                  plataformas já utilizadas pela empresa.
                </p>
              </div>

              <a
                href="https://wa.me/5511951594482"
                target="_blank"
                type="button"
                className="btn mt-3"
                style={buttonStyle}
                onMouseEnter={(e) => handleButtonHover(e, true)}
                onMouseLeave={(e) => handleButtonHover(e, false)}
              >
                Conheça mais
              </a>
            </div>
          </div>

          {/* CARD 4 */}
          <div className="col-sm-12 col-md-4">
            <div className="text-center shadow-sm p-4 rounded h-100 d-flex flex-column">
              <i className="bi bi-code-slash" style={iconStyle}></i>
              <div className="flex-grow-1">
                <h3 className="fs-4 fw-semibold text-primary-emphasis">
                  Desenvolvimento de Sistemas Sob Medida
                </h3>

                <p>
                  Criamos sistemas personalizados para atender às necessidades
                  reais do seu negócio, integrando processos, dados e operações
                  em uma única solução eficiente, segura e escalável.
                </p>
              </div>
              <a
                href="https://wa.me/5511951594482"
                target="_blank"
                type="button"
                className="btn mt-3"
                style={buttonStyle}
                onMouseEnter={(e) => handleButtonHover(e, true)}
                onMouseLeave={(e) => handleButtonHover(e, false)}
              >
                Conheça mais
              </a>
            </div>
          </div>

          {/* CARD 5 */}
          <div className="col-sm-12 col-md-4">
            <div className="text-center shadow-sm p-4 rounded h-100 d-flex flex-column">
              <i className="bi bi-robot" style={iconStyle}></i>
              <div className="flex-grow-1">
                <h3 className="fs-4 fw-semibold text-primary-emphasis">
                  Inteligência Artificial & Automação
                </h3>

                <p>
                  Implementamos soluções com IA para automatizar tarefas,
                  otimizar processos e melhorar a tomada de decisão, incluindo
                  chatbots inteligentes, fluxos automatizados e análises
                  avançadas de dados.
                </p>
              </div>

              <a
                href="https://wa.me/5511951594482"
                target="_blank"
                type="button"
                className="btn mt-3"
                style={buttonStyle}
                onMouseEnter={(e) => handleButtonHover(e, true)}
                onMouseLeave={(e) => handleButtonHover(e, false)}
              >
                Conheça mais
              </a>
            </div>
          </div>

          {/* CARD 6 */}
          <div className="col-sm-12 col-md-4">
            <div className="text-center shadow-sm p-4 rounded h-100 d-flex flex-column">
              <i className="bi bi-plug-fill" style={iconStyle}></i>
              <div className="flex-grow-1">
                <h3 className="fs-4 fw-semibold text-primary-emphasis">
                  Integrações de Sistemas
                </h3>

                <p>
                  Conectamos seus sistemas atuais para que trabalhem de forma
                  inteligente e integrada, aproveitando ao máximo a
                  infraestrutura tecnológica que você já possui.
                </p>
              </div>

              <a
                href="https://wa.me/5511951594482"
                target="_blank"
                type="button"
                className="btn mt-3"
                style={buttonStyle}
                onMouseEnter={(e) => handleButtonHover(e, true)}
                onMouseLeave={(e) => handleButtonHover(e, false)}
              >
                Conheça mais
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Steps;
