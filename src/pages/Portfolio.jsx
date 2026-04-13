import React from 'react';
import imgStayfe from '../assets/print-stayfe.png';
import imgStranger from '../assets/print-strangercings.jpg';

function Portfolio() {
  const projetos = [
    {
      nome: "Sistema de Mapeamento de Perigos (CAD)",
      imagem: imgStayfe, // Imagem adicionada aqui
      descricao: "Sistema de mapa para adicionar situações de perigo (assaltos, violência) visando prevenir ocorrências e melhorar a segurança.",
      disciplina: "CAD",
      tecnologias: "Lovable, Cloud, React, Node.js, Git",
      links: [
        { nome: "Stayfe", url: "https://preview--urban-safe-flow.lovable.app/map" }
      ]
    },
    {
      nome: "StrangerTrings (Introdução à Programação)",
      imagem: imgStranger, // Imagem adicionada aqui
      descricao: "Jogo 2D estilo corrida infinita ambientado no CIn-UFPE, inspirado no universo de Stranger Things.",
      disciplina: "Introdução à Programação",
      tecnologias: "Python, POO",
      links: [
        { nome: "Repositório Github: StrangerTrings ", url: "https://github.com/ass13-jpg/Projeto_IP_S.i_2025" }
      ]
    },
    {
      nome: "SafTrack (Sistemas Digitais)",
      descricao: "Simulador de um cofre na prática usando placa. Abre com luzes a partir da inserção da senha correta.",
      disciplina: "Sistemas Digitais",
      tecnologias: "Assembly, Hardware",
      links: [
        { nome: "Repositório Github: Safetrack", url: "https://github.com/ass13-jpg/Projeto_SD_S.I_2025" }
      ]
    }
  ];

  const estiloImagem = {
    maxWidth: '100%',
    height: 'auto',
    borderRadius: '8px',
    border: '1px solid #ddd',
    margin: '10px 0'
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Meu Portfólio</h1>
      {projetos.map((projeto, index) => (
        <div key={index} style={{ border: '1px solid #ccc', margin: '10px 0', padding: '15px', borderRadius: '8px' }}>
          <h2>{projeto.nome}</h2>
          
          {/* Se a imagem existir no objeto, ela será mostrada na tela */}
          {projeto.imagem && (
            <img src={projeto.imagem} alt={`Captura de tela de ${projeto.nome}`} style={estiloImagem} />
          )}

          <p><strong>Disciplina:</strong> {projeto.disciplina}</p>
          <p><strong>Descrição:</strong> {projeto.descricao}</p>
          <p><strong>Tecnologias:</strong> {projeto.tecnologias}</p>
          <div>
            <strong>Links úteis:</strong>
            <ul>
              {projeto.links.map((link, i) => (
                <li key={i}><a href={link.url} target="_blank" rel="noreferrer">{link.nome}</a></li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Portfolio;