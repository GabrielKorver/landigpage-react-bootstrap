function FAQComponent() {
  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Perguntas Frequentes</h2>

      <div className="accordion" id="faqAccordion">
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseOne"
            >
              <strong>O que é a Blue Peak Solutions?</strong>
            </button>
          </h2>
          <div
            id="collapseOne"
            className="accordion-collapse collapse show"
            data-bs-parent="#faqAccordion"
          >
            <div className="accordion-body">
              Somos uma empresa especializada em desenvolvimento de sistemas,
              automação e soluções com Inteligência Artificial.
            </div>
          </div>
        </div>

        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseTwo"
            >
              <strong>Vocês desenvolvem e-commerce?</strong>
            </button>
          </h2>
          <div
            id="collapseTwo"
            className="accordion-collapse collapse"
            data-bs-parent="#faqAccordion"
          >
            <div className="accordion-body">
              Sim! Criamos e-commerces personalizados e de alta performance.
            </div>
          </div>
        </div>

        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseThree"
            >
              <strong>Como funciona a automação de processos?</strong>
            </button>
          </h2>
          <div
            id="collapseThree"
            className="accordion-collapse collapse"
            data-bs-parent="#faqAccordion"
          >
            <div className="accordion-body">
              Utilizamos tecnologias avançadas para automatizar fluxos de
              trabalho, reduzindo custos operacionais e aumentando a eficiência
              dos seus processos.
            </div>
          </div>
        </div>

        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseFour"
            >
              <strong>Quais tecnologias vocês utilizam?</strong>
            </button>
          </h2>
          <div
            id="collapseFour"
            className="accordion-collapse collapse"
            data-bs-parent="#faqAccordion"
          >
            <div className="accordion-body">
              Trabalhamos com as tecnologias mais modernas e atualizadas do
              mercado, incluindo React, Node.js, Python, machine learning e
              cloud computing.
            </div>
          </div>
        </div>

        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseFive"
            >
              <strong>Quanto tempo leva para desenvolver um projeto?</strong>
            </button>
          </h2>
          <div
            id="collapseFive"
            className="accordion-collapse collapse"
            data-bs-parent="#faqAccordion"
          >
            <div className="accordion-body">
              O prazo depende da complexidade do projeto. Realizamos uma análise
              detalhada para fornecer uma estimativa precisa e ajustarmos os
              prazos de acordo com suas necessidades.
            </div>
          </div>
        </div>

        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseSix"
            >
              <strong>Vocês oferecem suporte após a entrega?</strong>
            </button>
          </h2>
          <div
            id="collapseSix"
            className="accordion-collapse collapse"
            data-bs-parent="#faqAccordion"
          >
            <div className="accordion-body">
              Sim, oferecemos suporte técnico contínuo, manutenção, atualizações
              e monitoramento para garantir que seu sistema funcione sem
              problemas.
            </div>
          </div>
        </div>

        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseSeven"
            >
              <strong>
                Como funciona a Inteligência Artificial nas nossas soluções?
              </strong>
            </button>
          </h2>
          <div
            id="collapseSeven"
            className="accordion-collapse collapse"
            data-bs-parent="#faqAccordion"
          >
            <div className="accordion-body">
              Implementamos IA para análise de dados, previsões, recomendações
              personalizadas e automação de tarefas complexas, aumentando a
              inteligência do seu negócio.
            </div>
          </div>
        </div>

        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseEight"
            >
              <strong>Qual é o valor mínimo para um projeto?</strong>
            </button>
          </h2>
          <div
            id="collapseEight"
            className="accordion-collapse collapse"
            data-bs-parent="#faqAccordion"
          >
            <div className="accordion-body">
              Não temos um valor mínimo fixo. Trabalhamos com diferentes escalas
              de projetos, desde soluções menores até grandes iniciativas
              corporativas. Entre em contato para uma proposta personalizada.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FAQComponent;
