import { HomeImageContainer } from "../HomeImageContainer";

export const IntroductionSection = ({ cosmicPaused, onToggleCosmicMotion }: { cosmicPaused: boolean; onToggleCosmicMotion: () => void }) => (
  <section id="home" className="hero section" aria-labelledby="hero-title">
    <div className="content-wrap hero-layout">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-mark" aria-hidden="true">#</span> Pablo Henrique / Desenvolvedor full stack</p>
        <h1 id="hero-title">Código para o que vem <span>depois do deploy.</span></h1>
        <p className="hero-lead">Sou Pablo. Trabalho entre web, mobile e backend — construindo produto novo e cuidando do que já está em produção.</p>
        <div className="hero-actions">
          <a className="action action-primary" href="#projects">Ver trabalho <span aria-hidden="true">↘</span></a>
          <a className="action action-secondary" href="#contacts">Vamos conversar <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <HomeImageContainer paused={cosmicPaused} onToggleMotion={onToggleCosmicMotion} />
    </div>
    <div className="content-wrap hero-bottom" aria-hidden="true">
      <span>WEB · MOBILE · BACKEND</span>
      <span>PORTFÓLIO / PABLO</span>
    </div>
  </section>
);
