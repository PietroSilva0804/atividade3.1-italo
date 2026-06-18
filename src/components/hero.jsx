import Image from "../assets/hero.png";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-text">

        <span className="badge">
          PORTFOLIO 2026
        </span>

        <h1>
          Creative Digital
          <br />
          Experiences
        </h1>

        <p>
          Web Design, Branding e Experiências
          Digitais para empresas modernas.
        </p>

        <div className="buttons">
          <button>Ver Projetos</button>
          <button className="outline">
            Contato
          </button>
        </div>

      </div>

      <div className="hero-image">
        <img src={Image} alt="" />
      </div>

    </section>
  );
}

export default Hero;