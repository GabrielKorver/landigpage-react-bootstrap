import {
  SiReact,
  SiNodedotjs,
  SiJavascript,
  SiTypescript,
  SiMysql,
  SiGit,
  SiBootstrap,
  SiHtml5,
  SiCss3,
  SiPython,
  SiGithub,
  SiAngular,
  SiDocker,
} from "react-icons/si";

const TechSlider = () => {
  const technologies = [
    { Icon: SiHtml5, name: "HTML5" },
    { Icon: SiCss3, name: "CSS3" },
    { Icon: SiJavascript, name: "JavaScript" },
    { Icon: SiTypescript, name: "TypeScript" },
    { Icon: SiReact, name: "React" },
    { Icon: SiNodedotjs, name: "Node.js" },
    { Icon: SiAngular, name: "Angular" },
    { Icon: SiPython, name: "Python" },
    { Icon: SiMysql, name: "MySQL" },
    { Icon: SiGit, name: "Git" },
    { Icon: SiGithub, name: "GitHub" },
    { Icon: SiBootstrap, name: "Bootstrap" },
    { Icon: SiDocker, name: "Docker" },
  ];

  return (
    <section
      style={{
        padding: "4rem 2rem",
        backgroundColor: "#ffffff",
        textAlign: "center",
      }}
    >
      <h1
        style={{
          color: "#133d55",
          fontSize: "2.5rem",
          fontWeight: "700",
          marginBottom: "1rem",
        }}
      >
        Nossas Tecnologias
      </h1>

      <h2
        style={{
          color: "#133d55",
          fontSize: "1.1rem",
          fontWeight: "400",
          marginBottom: "3rem",
          maxWidth: "700px",
          marginInline: "auto",
          lineHeight: "1.6",
        }}
      >
        Utilizamos as linguagens de programação mais avançadas para transformar
        suas ideias em sistemas de sucesso!
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "2rem",
          flexWrap: "wrap",
          maxWidth: "1000px",
          margin: "0 auto",
        }}
      >
        {technologies.map((tech, index) => (
          <div
            key={index}
            style={{
              width: "110px",
              height: "130px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "12px",
              padding: "1rem",
              transition: "all 0.3s ease",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.boxShadow =
                "0 10px 25px rgba(19, 61, 85, 0.15)";
              e.currentTarget.style.backgroundColor = "#f8f9fa";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
              e.currentTarget.style.backgroundColor = "transparent";
            }}
          >
            <tech.Icon size={60} color="#133d55" />

            <span
              style={{
                marginTop: "0.7rem",
                fontSize: "0.85rem",
                fontWeight: "600",
                color: "#133d55",
              }}
            >
              {tech.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TechSlider;
