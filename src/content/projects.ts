export type Project = {
  id: string;
  name: string;
  category: string;
  description: string;
  work: string;
  stackLabel?: string;
  stack?: string[];
  visual?: "colibri" | "friday" | "maker" | "seller";
  visualStory?: {
    heading: string;
    steps: string[];
    outcome?: string;
  };
  publicUrl?: string;
};

export const projects: Project[] = [
  {
    id: "colibri",
    name: "Colibri / RS Solutions",
    category: "Software para restaurantes",
    description: "A Colibri reúne PDV, gestão, cardápio digital, pedidos e delivery para restaurantes.",
    work: "No dia a dia, construo interfaces web e mobile, integro APIs, investigo falhas e ajudo a evoluir aplicações que já estão em produção.",
    stackLabel: "Stack do ambiente",
    stack: ["Next.js", "React", "TypeScript", "React Native", "Node.js", "NestJS", "MongoDB"],
    visual: "colibri",
    visualStory: { heading: "O que a Colibri reúne", steps: ["PDV", "Pedidos", "Delivery"], outcome: "Operação do restaurante" },
  },
  {
    id: "friday",
    name: "FRIDAY",
    category: "Ferramenta aberta para desenvolvimento com agentes",
    description: "O FRIDAY é um kit de skills para trabalhar com Codex e Claude Code sem perder o fio das decisões. Ele organiza o caminho da ideia à revisão dentro do repositório.",
    work: "Desenho os fluxos, organizo requisitos e tarefas e desenvolvo as skills, a documentação e o instalador de linha de comando.",
    stackLabel: "Stack",
    stack: ["TypeScript", "Node.js", "YAML", "Markdown"],
    visual: "friday",
    visualStory: { heading: "Da ideia à revisão", steps: ["Ideia", "Requisitos", "Tarefas", "Revisão"] },
    publicUrl: "https://github.com/pablohcs7/FRIDAY",
  },
  {
    id: "makerbuddy",
    name: "MakerBuddy",
    category: "Impressão 3D",
    description: "O MakerBuddy ajuda a organizar a rotina de uma operação de impressão 3D: pedidos, produção e custos no mesmo lugar.",
    work: "Aqui trabalho de ponta a ponta: telas web e mobile, APIs, dados e testes.",
    stackLabel: "Stack",
    stack: ["TypeScript", "Next.js", "React Native/Expo", "NestJS", "PostgreSQL", "SQLite"],
    visual: "maker",
    visualStory: { heading: "Rotina da impressão 3D", steps: ["Pedido", "Produção", "Custos"] },
  },
  {
    id: "sellerbuddy",
    name: "SellerBuddy",
    category: "Gestão para marketplaces",
    description: "O SellerBuddy reúne ferramentas para quem vende em marketplaces, da organização de produtos e despesas à formação de preço.",
    work: "Construo interface e API, cuido de login e permissões, modelo dados e implemento regras de precificação com testes.",
    stackLabel: "Stack",
    stack: ["TypeScript", "Next.js", "NestJS", "MongoDB", "TanStack Query", "Playwright"],
    visual: "seller",
    visualStory: { heading: "Como o produto ajuda", steps: ["Produtos", "Despesas"], outcome: "Formação de preço" },
  },
];
