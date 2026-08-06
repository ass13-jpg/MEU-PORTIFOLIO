import { Stethoscope, Sparkles, Cpu, Gamepad2 } from "lucide-react";

export const projects = [
  {
    id: "clinidesk",
    number: "01",
    title: "CliniDesk",
    category: "Fullstack · Web Saúde",
    icon: Stethoscope,
    color: "proj-blue",
    tagline:
      "Gestão de agendamentos para clínicas multi-setoriais, com alertas de horário em tempo real e autenticação segura.",
    description:
      "MVP construído para o Núcleo da Pessoa Idosa (NPI), unificando o fluxo de agendamento, confirmação de presença e comunicação com pacientes em uma única interface — resolvendo problemas clássicos de sincronização de horários e gestão de filas em clínicas de múltiplos setores.",
    highlights: [
      "Alertas dinâmicos de horário com Smart Color-Coding (verde / amarelo / vermelho)",
      "Check-in de presença e agendamento conjunto de retorno",
      "Notificações via WhatsApp e comprovantes em PDF / impressora térmica",
      "Autenticação via Cookies HttpOnly + JWT, mitigando XSS",
    ],
    stack: ["React", "Vite", "Node.js", "Express", "MongoDB Atlas", "Docker", "JWT"],
    links: {
      repo: "https://github.com/albertsantanadev/CliniDesk",
      demo: "https://clindig.cin.ufpe.br/npi/",
    },
  },
  {
    id: "synapseedu",
    number: "02",
    title: "SynapseEdu",
    category: "Fullstack · IA Pedagógica",
    icon: Sparkles,
    color: "proj-violet",
    tagline:
      "Plataforma de acervo educacional que usa um LLM para gerar descrições e tags automaticamente, acelerando a catalogação de conteúdo.",
    description:
      "Desenvolvido para centralizar vídeos, PDFs e links de uma equipe de conteudistas. O diferencial é o Smart Assist: a partir do título e tipo de material, um LLM sugere descrição pedagógica e tags, que o conteudista pode aceitar ou editar livremente — sem nunca bloquear o cadastro manual em caso de falha.",
    highlights: [
      "Smart Assist via Groq API (Llama 3.3) para descrição e tags automáticas",
      "Arquitetura resiliente com fallback manual e logs estruturados de uso da IA",
      "Health check real do PostgreSQL, não apenas do processo",
      "UI inspirada em fichários de biblioteca clássicos",
    ],
    stack: ["Python 3.12", "FastAPI", "SQLAlchemy", "PostgreSQL (Neon)", "React 18", "Tailwind v4", "Docker"],
    links: {
      repo: "https://github.com/albertsantanadev/SynapseEdu",
      demo: "https://synapse-edu-one.vercel.app/",
    },
  },
  {
    id: "smarthome-cin",
    number: "03",
    title: "SmartHome.cin",
    category: "C++ Backend · Simulador IoT",
    icon: Cpu,
    color: "proj-coral",
    tagline:
      "Simulador de casa inteligente que resolve a interoperabilidade entre dispositivos IoT de fabricantes diferentes via um Hub central em C++.",
    description:
      "Projeto para a disciplina de Estrutura de Dados e Orientação a Objetos (EDOO), demonstrando como POO resolve problemas reais de interoperabilidade entre dispositivos heterogêneos — lâmpadas, ar-condicionado e câmeras — através de um Smart Hub centralizado com API REST própria.",
    highlights: [
      "Smart Hub em C++ aplicando Polimorfismo e Herança",
      "Cálculo dinâmico de consumo energético em Watts",
      "API REST própria com httplib.h e nlohmann/json",
      "Interface React consumindo o hub em tempo real",
    ],
    stack: ["C++", "httplib.h", "nlohmann/json", "WinSock2", "React", "Tailwind CSS"],
    links: {
      repo: "https://github.com/albertsantanadev/SmartHome.cin",
    },
  },
  {
    id: "strangercings",
    number: "04",
    title: "StrangerCings",
    category: "Python & Pygame · Jogo 2D",
    icon: Gamepad2,
    color: "proj-dark",
    tagline:
      "Endless runner 2D ambientado no CIn-UFPE, com geração procedural de obstáculos e trilha sonora dinâmica inspirada em Stranger Things.",
    description:
      "Motor multimídia construído do zero com Pygame, com lógica procedural para geração de obstáculos e itens, um sistema de probabilidade que alterna entre Mundo Normal e Mundo Invertido, e transições de áudio com fade suave entre as trilhas de cada mundo.",
    highlights: [
      "Geração procedural de obstáculos e itens colecionáveis",
      "Sistema de probabilidade dinâmico (1% mundo normal / 4% mundo invertido)",
      "Transições de áudio com fade entre faixas estéreo via pygame.mixer",
      "Gerenciamento de caminhos multiplataforma com os.path",
    ],
    stack: ["Python 3", "Pygame", "pygame.mixer", "random", "os", "sys"],
    links: {
      repo: "https://github.com/albertsantanadev/Stranger_CINgs",
    },
  },
];