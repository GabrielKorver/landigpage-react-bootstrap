import imgBenefits1 from "./../../assets/personalizado.png";
import imgBenefits2 from "./../../assets/cliente.png";
import imgBenefits3 from "./../../assets/internet.png";
import imgBenefits4 from "./../../assets/suporte.png";
import imgBenefits5 from "./../../assets/seguranca.png";
import imgBenefits6 from "./../../assets/prazo.png";

const Benefits = () => {
  const iconStyle = {
    width: "70px",
    height: "70px",
    backgroundColor: "#92e5f7",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 16px",
  };

  return (
    <section id="beneficios" className="my-5">
      <div className="container">
        {/* Título */}
        <div className="row">
          <h2
            className="border-bottom pb-3 text-center fw-bold"
            style={{ color: "#133d55" }}
          >
            Benefícios de trabalhar conosco
          </h2>
        </div>

        {/* Subtítulo */}
        <div className="row">
          <p
            className="text-center mt-3 mb-4"
            style={{
              color: "#133d55",
              maxWidth: "700px",
              marginInline: "auto",
              lineHeight: "1.6",
            }}
          >
            Essas são as vantagens que tornam nossa entrega diferenciada,
            estratégica e focada em resultados reais para o seu negócio.
          </p>
        </div>

        {/* Cards */}
        <div className="row g-4 align-items-stretch">

          {/* CARD 1 */}
          <div className="col-sm-12 col-md-4">
            <div className="text-center shadow-sm p-4 rounded h-100 d-flex flex-column">
              <div style={iconStyle}>
                <img src={imgBenefits1} alt="Personalização" style={{ width: "36px", filter: "brightness(0) saturate(100%) invert(17%) sepia(17%) saturate(1495%) hue-rotate(165deg) brightness(94%) contrast(92%)" }} />
              </div>
              <div className="flex-grow-1">
                <h3 className="fs-4 fw-semibold" style={{ color: "#133d55" }}>
                  Personalização
                </h3>
                <p style={{ color: "#386fa5" }}>
                  Seu projeto será totalmente personalizado de acordo com sua
                  marca, garantindo identidade, coerência visual e estratégia.
                </p>
              </div>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="col-sm-12 col-md-4">
            <div className="text-center shadow-sm p-4 rounded h-100 d-flex flex-column">
              <div style={iconStyle}>
                <img src={imgBenefits2} alt="Foco no Cliente" style={{ width: "36px", filter: "brightness(0) saturate(100%) invert(17%) sepia(17%) saturate(1495%) hue-rotate(165deg) brightness(94%) contrast(92%)" }} />
              </div>
              <div className="flex-grow-1">
                <h3 className="fs-4 fw-semibold" style={{ color: "#133d55" }}>
                  Foco no Cliente
                </h3>
                <p style={{ color: "#386fa5" }}>
                  Desenvolvemos soluções centradas na experiência do usuário,
                  garantindo usabilidade e alta conversão.
                </p>
              </div>
            </div>
          </div>

          {/* CARD 3 */}
          <div className="col-sm-12 col-md-4">
            <div className="text-center shadow-sm p-4 rounded h-100 d-flex flex-column">
              <div style={iconStyle}>
                <img src={imgBenefits3} alt="Globalização" style={{ width: "36px", filter: "brightness(0) saturate(100%) invert(17%) sepia(17%) saturate(1495%) hue-rotate(165deg) brightness(94%) contrast(92%)" }} />
              </div>
              <div className="flex-grow-1">
                <h3 className="fs-4 fw-semibold" style={{ color: "#133d55" }}>
                  Alcance Global
                </h3>
                <p style={{ color: "#386fa5" }}>
                  Estruturamos seu projeto para expandir mercados e aumentar
                  oportunidades de crescimento.
                </p>
              </div>
            </div>
          </div>

          {/* CARD 4 */}
          <div className="col-sm-12 col-md-4">
            <div className="text-center shadow-sm p-4 rounded h-100 d-flex flex-column">
              <div style={iconStyle}>
                <img src={imgBenefits4} alt="Suporte" style={{ width: "36px", filter: "brightness(0) saturate(100%) invert(17%) sepia(17%) saturate(1495%) hue-rotate(165deg) brightness(94%) contrast(92%)" }} />
              </div>
              <div className="flex-grow-1">
                <h3 className="fs-4 fw-semibold" style={{ color: "#133d55" }}>
                  Suporte Contínuo
                </h3>
                <p style={{ color: "#386fa5" }}>
                  Oferecemos acompanhamento estratégico para manter seu sistema
                  atualizado, seguro e performando.
                </p>
              </div>
            </div>
          </div>

          {/* CARD 5 */}
          <div className="col-sm-12 col-md-4">
            <div className="text-center shadow-sm p-4 rounded h-100 d-flex flex-column">
              <div style={iconStyle}>
                <img src={imgBenefits5} alt="Segurança" style={{ width: "36px", filter: "brightness(0) saturate(100%) invert(17%) sepia(17%) saturate(1495%) hue-rotate(165deg) brightness(94%) contrast(92%)" }} />
              </div>
              <div className="flex-grow-1">
                <h3 className="fs-4 fw-semibold" style={{ color: "#133d55" }}>
                  Segurança
                </h3>
                <p style={{ color: "#386fa5" }}>
                  Aplicamos boas práticas e tecnologias modernas para proteger
                  dados e garantir confiabilidade.
                </p>
              </div>
            </div>
          </div>

          {/* CARD 6 */}
          <div className="col-sm-12 col-md-4">
            <div className="text-center shadow-sm p-4 rounded h-100 d-flex flex-column">
              <div style={iconStyle}>
                <img src={imgBenefits6} alt="Prazo" style={{ width: "36px", filter: "brightness(0) saturate(100%) invert(17%) sepia(17%) saturate(1495%) hue-rotate(165deg) brightness(94%) contrast(92%)" }} />
              </div>
              <div className="flex-grow-1">
                <h3 className="fs-4 fw-semibold" style={{ color: "#133d55" }}>
                  Cumprimento de Prazos
                </h3>
                <p style={{ color: "#386fa5" }}>
                  Trabalhamos com planejamento estratégico para entregar
                  projetos dentro do prazo e com excelência.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Benefits;
