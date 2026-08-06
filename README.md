<div align="center">

# 🌌 Portfólio Albert Santos

**Plataforma web pessoal de alta performance, apresentando projetos fullstack, trajetória acadêmica no CIn-UFPE e bagagem em infraestrutura de redes.**

[![Vite](https://img.shields.io/badge/Vite-v5.0+-646CFF?style=flat&logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-v18+-61DAFB?style=flat&logo=react&logoColor=black)](https://react.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-v3.0+-06B6D4?style=flat&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=flat&logo=vercel&logoColor=white)](https://vercel.com/)
[![Licença](https://img.shields.io/badge/Licen%C3%A7a-MIT-green)](LICENSE)

</div>

---

## 📋 Descrição do Projeto

O **Portfólio v2.0.0** é a evolução da presença digital de **Albert Santos**, graduando em Sistemas de Informação no **CIn-UFPE** e Técnico em Redes de Computadores. O projeto foi projetado com uma interface minimalista e dinâmica (*scannable*), destacando a convergência entre engenharia de software moderna, animações performáticas e arquitetura de sistemas.

Desenvolvido com **React** e **Vite**, o site conta com um canvas interativo de partículas/constelações em tempo real, suporte a múltiplos canais de contato, download imediato de currículo e linha do tempo de trajetória profissional/acadêmica. Além disso, conta com uma estratégia de **deploy duplo** (Vercel para ambiente global e servidor Linux CIn-UFPE via ambiente acadêmico).

---

## 🚀 Funcionalidades Principais

* 🎨 **Canvas Interativo de Constelação** — Renderização customizada em tempo real via HTML5 Canvas, otimizada para baixo consumo de CPU e GPU.
* ⏳ **Linha do Tempo Cronométrica (`timeline.js`)** — Apresentação estruturada e cronológica de projetos (CliniDesk, SynapseEdu, SmartHome.cin) e experiências profissionais (CESAR, Recife Tecnologia).
* 📄 **Download e Visualização de CV** — Integração com armazenamento estático em `public/` para download direto de PDF higienizado.
* 📬 **Canais de Contato Duplos** — Suporte a múltiplos e-mails institucionais e pessoais (`ass13@cin.ufpe.br` e `albertsantos.s.t.i@gmail.com`) com cópia e acionamento direto via cliente de e-mail.
* 📱 **Layout Responsivo e Otimizado** — Adaptação fluida desde dispositivos móveis até telas ultra-wide usando Tailwind CSS.
* 🌐 **Estratégia de Deploy Duplo** — Build otimizada com caminhos relativos (`base: './'`) permitindo hospedagem simultânea em subpastas Apache (servidor CIn) e na nuvem (Vercel).

---

## 🛠️ Tecnologias e Linguagens

| Camada | Tecnologia | Função |
| :--- | :--- | :--- |
| **Frontend** | React.js v18+ + Vite | SPA de alta performance com suporte a HMR |
| **Estilização** | Tailwind CSS | Sistema de design moderno e utilitário |
| **Animações** | Lucide React + CSS Animations | Ícones vetoriais leves e efeitos de transição |
| **Gráficos** | HTML5 Canvas API | Renderização interativa do efeito de partículas |
| **Hospedagem** | Vercel + Servidor Linux CIn | Deploy automatizado em nuvem e servidor acadêmico |

---

## 📦 Bibliotecas e Frameworks

**Frontend & UI:**

* `react` / `react-dom` — Biblioteca base para a construção das interfaces baseadas em componentes.
* `lucide-react` — Conjunto de ícones vetoriais modernos e otimizados para React.
* `tailwindcss` / `postcss` / `autoprefixer` — Processamento de estilos e utilitários de design.
* `vite` — Bundler ultra-rápido para compilação do código de produção em `/dist`.

---

## ⚙️ Pré-requisitos e Instalação

### Requisitos

* **Node.js** v18 ou superior
* **npm** ou **pnpm**
* **Git**

### Clonar o Repositório

```bash
git clone [https://github.com/albertsantanadev/Portifolio_Albert_Santos.git](https://github.com/albertsantanadev/Portifolio_Albert_Santos.git)
cd Portifolio_Albert_Santos