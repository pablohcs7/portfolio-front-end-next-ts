export const ContactSection = () => (
  <section id="contacts" className="section contact-section" aria-labelledby="contact-title">
    <div className="content-wrap contact-layout">
      <div>
        <p className="eyebrow"><span aria-hidden="true">#</span> contato</p>
        <h2 id="contact-title">Tem uma vaga, um projeto ou uma parceria na mesa? <em>Me chama.</em></h2>
      </div>
      <div className="contact-actions">
        <a className="action action-primary" href="mailto:pablohenriquec7@gmail.com">Escrever um email <span aria-hidden="true">↗</span></a>
        <a className="action action-secondary" href="https://www.linkedin.com/in/pablohcs7/" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
      </div>
    </div>
  </section>
);
