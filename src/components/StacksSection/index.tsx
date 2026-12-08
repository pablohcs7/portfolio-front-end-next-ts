const capabilities = [
  { title: "Interface & produto", description: "Construo interfaces web com React e Next.js, olhando para o fluxo que a pessoa percorre." },
  { title: "APIs & dados", description: "Desenvolvo serviços com Node.js e NestJS, integro APIs e trabalho com regras de negócio e persistência." },
  { title: "Mobile & operação", description: "Trabalho com React Native e com aplicações que precisam continuar úteis depois de entrar em produção." },
];

export const StacksSection = () => (
  <div className="capabilities" aria-label="Áreas de atuação">
    <p className="field-label">Onde costumo atuar</p>
    {capabilities.map((capability, index) => (
      <div className="capability" key={capability.title}>
        <span aria-hidden="true">0{index + 1}</span>
        <div>
          <h3>{capability.title}</h3>
          <p>{capability.description}</p>
        </div>
      </div>
    ))}
  </div>
);
