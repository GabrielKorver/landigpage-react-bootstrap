import imgprimaryBps from "./../../assets/business.png";
import Style from "../PrimaryBps/PrimaryBps.module.css";

const PrimaryBps = () => {
  const handleButtonHover = (e, isHovering) => {
    if (isHovering) {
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
      <section id="sobre" className={Style.banner}>
        <div className="container-fluid">
          <div className="row align-items-center">
            <div className="col-sm-12 col-md-6 d-flex flex-column justify-content-center align-items-center text-center">
              <h1 id="Sobre" className="fw-bold" style={{ color: "#133d55" }}>
                A melhor solução para sua empresa
              </h1>
              <br />
              <p style={{ color: "#386fa5" }}>
                Somos uma empresa de TI especializada no desenvolvimento de
                sistemas sob medida, automação de processos, soluções com
                Inteligência Artificial e e-commerce de alta performance.
                <br /> Acreditamos que tecnologia não deve ser apenas
                implementada, ela precisa resolver problemas reais, otimizar
                recursos e gerar crescimento sustentável. <br />
                Atuamos desde a criação de sistemas do zero até a evolução e
                integração de plataformas já existentes, potencializando ao
                máximo as ferramentas que o cliente já utiliza.
                <br />
                Nosso foco é entender o negócio a fundo para entregar soluções
                que façam sentido operacional, financeiro e estratégico.
              </p>
              <a
                href="https://wa.me/5511951594482"
                target="_blank"
                className="btn mt-3"
                style={{
                  backgroundColor: "#133D55",
                  borderColor: "#133D55",
                  color: "#fff",
                  transition: "all 0.3s ease",
                  padding: "0.75rem 1.5rem",
                  fontSize: "1rem",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => handleButtonHover(e, true)}
                onMouseLeave={(e) => handleButtonHover(e, false)}
              >
                Conheça mais
              </a>
            </div>
            <div className="col">
              <img
                src={imgprimaryBps}
                className="img-fluid mt-3 rounded"
                alt="img-logo"
                style={{ maxWidth: "100%" }}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrimaryBps;
