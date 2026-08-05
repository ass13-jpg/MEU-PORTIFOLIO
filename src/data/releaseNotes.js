export const releaseNotes = {
  version: "v2.0.0",
  previousVersion: "v1.0.0",
  intro:
    "v1.0.0 foi meu primeiro passo com React: um site simples, feito para aprender. Cumpriu seu papel. v2.0.0 é a versão que representa quem eu sou hoje como engenheiro.",
  sections: [
    {
      label: "Adicionado",
      color: "signal",
      items: [
        "Novo design system dark-tech, com identidade visual própria",
        "4 projetos documentados em profundidade",
        "Seção de estratégia de deploy duplo (Vercel + infraestrutura própria no CIn-UFPE)",
        "Micro-interações e animações com Framer Motion",
      ],
    },
    {
      label: "Alterado",
      color: "coral",
      items: [
        "Arquitetura de componentes totalmente reescrita, orientada a dados",
        "Copy e identidade visual profissionalizados",
      ],
    },
    {
      label: "Removido",
      color: "muted",
      items: ["Layout estático da v1.0.0 (permanece disponível como release histórica no GitHub)"],
    },
  ],
};