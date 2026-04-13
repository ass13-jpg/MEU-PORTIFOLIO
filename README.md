# Meu Portfólio - Albert Santos 🚀

Este é o repositório do meu portfólio pessoal, desenvolvido como parte das atividades da disciplina (insira o nome da disciplina, ex: Desenvolvimento Web) no Centro de Informática (CIn) da UFPE. O site apresenta minha trajetória acadêmica, projetos e objetivos profissionais.

## 🔗 Link do Projeto
[Acesse meu portfólio aqui](https://cin.ufpe.br/~ass13/)

---

## 🧠 Reflexões sobre o Aprendizado

### a) Escolha da Abordagem de Construção (Vite)
Para o desenvolvimento deste projeto, optei por utilizar o **React com o Vite** no lugar do tradicional Create React App (CRA). A escolha se deu por alguns motivos principais:
1. **Performance:** O Vite é extremamente rápido para iniciar o servidor de desenvolvimento e atualiza a tela instantaneamente (HMR) a cada salvamento, o que agiliza muito o fluxo de trabalho.
2. **Build Otimizado:** Como o objetivo final era hospedar um site estático (SSG - Static Site Generation) no servidor web do CIn (`public_html`), o Vite gerou a pasta `dist` de forma muito eficiente, entregando apenas HTML, CSS e JS puros.
3. **Modernidade:** O Vite é a ferramenta recomendada atualmente pela própria documentação oficial do React.

### b) Principais Dificuldades
Durante o desenvolvimento, encontrei alguns desafios que me ajudaram a entender melhor o ecossistema do React:
* **Caminho de Imagens e Assets:** Entender a diferença entre importar imagens na pasta `src/assets` e arquivos estáticos (como o favicon) na pasta `public`. Tive erros de compilação quando os caminhos ou extensões não batiam exatamente com os nomes dos arquivos.
* **Rotas em Subdiretórios:** Como o site não foi hospedado na raiz de um domínio, mas sim na pasta de usuário do CIn (`/~ass13/`), me deparei com a "tela branca" porque o React Router não conseguia renderizar os caminhos. Descobri que precisava configurar a propriedade `basename` no `BrowserRouter` e a `base` no `vite.config.js`.

### c) Principais Aprendizados
* **Renderização Condicional:** Aprendi a usar lógica JavaScript (como `.map` e operadores lógicos) para renderizar listas de projetos e ocultar imagens caso elas não existissem no objeto do projeto (ex: o projeto SafTrack).
* **Estilização e Flexbox:** Utilizei estilos inline no React para ajustar tamanhos de imagem, criar bordas circulares (`borderRadius: 50%`) e usar Flexbox para alinhar e centralizar os links do menu de navegação.
* **Processo de Deploy:** Compreendi a diferença entre o ambiente de desenvolvimento (`npm run dev`) e o ambiente de produção (`npm run build`), além de realizar a transferência via FTP/SFTP para o servidor da universidade.

### d) Uso de Ferramentas de IA
Utilizei o **Google Gemini** como um "pair programmer" (programador parceiro) durante o projeto. A IA me ajudou de forma direta nas seguintes tarefas:
* **Debugging:** Ao enfrentar a "tela preta" ou erros vermelhos no console do Vite, colei as mensagens de erro (ou prints) para a IA, que me ajudou a identificar que o problema era o `basename` das rotas ou imports com nomes incorretos.
* **Boas Práticas de Código:** O Gemini me auxiliou a formatar as estruturas dos componentes (como a página `Home.jsx` e `Sobre.jsx`), ensinando onde colocar estilos inline e como separar cada seção do site.
* **Orientação de Infraestrutura:** A IA guiou o meu passo a passo de configuração do `vite.config.js` e explicou como funcionava o processo de jogar os arquivos da pasta `dist` para a `public_html` do servidor do CIn.