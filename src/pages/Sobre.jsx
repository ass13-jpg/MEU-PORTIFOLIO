import React from 'react';

function Sobre() {
  return (
    <div style={{ padding: '20px', lineHeight: '1.6' }}>
      <h1>Sobre Mim</h1>
      
      <section>
        <h2>Trajetória Acadêmica</h2>
        <p>
          Minha jornada na tecnologia começou com a formação técnica em <strong>Redes de Computadores</strong>, 
          onde desenvolvi uma base sólida em infraestrutura, conectividade e performance de sistemas. 
          Essa experiência me deu uma visão diferenciada sobre como o software se comunica com o hardware e a rede.
        </p>
        <p>
          Atualmente, sou graduando em <strong>Sistemas de Informação pelo Centro de Informática (CIn) da UFPE</strong>. 
          No CIn, tenho aprofundado meus conhecimentos em Engenharia de Software, Algoritmos e Desenvolvimento de 
          Soluções voltadas para problemas reais da sociedade.
        </p>
      </section>

      <section>
        <h2>Habilidades Técnicas</h2>
        <ul>
          <li><strong>Linguagens:</strong> JavaScript (ES6+), Python, Assembly.</li>
          <li><strong>Web:</strong> React, HTML5, CSS3.</li>
          <li><strong>Hardware/IoT:</strong> Arduino, Integração de Sensores, Sistemas Digitais.</li>
          <li><strong>Infraestrutura:</strong> Redes de Computadores, Conectividade e Performance.</li>
          <li><strong>Metodologias:</strong> Programação Orientada a Objetos (POO), Lógica de Programação, Debugging.</li>
        </ul>
      </section>

      <section>
        <h2>Interesses em Tecnologia</h2>
        <p>
          <strong>Sempre busco expandir meus horizontes e estar por dentro do que há de novo. Atualmente, meus principais focos de interesse são:</strong>
        </p>
        <ul>
          <li><strong>Desenvolvimento Full-Stack:</strong> Criar soluções completas, desde a interface do usuário até a lógica do servidor.</li>
          <li><strong>Arquitetura de Sistemas:</strong> Estudar como estruturar softwares para que sejam escaláveis e seguros.</li>
          <li><strong>Cybersegurança:</strong> Aproveitar minha base em redes para entender melhor a proteção de dados e sistemas.</li>
          <li><strong>Cloud Computing:</strong> Explorar o potencial da computação em nuvem para otimizar infraestruturas tecnológicas.</li>
        </ul>
      </section>

      <section>
        <h2>Objetivos Profissionais</h2>
        <p>
          Meu objetivo é atuar como Engenheiro de Software, focando na criação de sistemas escaláveis e 
          eficientes. Tenho grande interesse em arquitetura de sistemas e em como a tecnologia pode ser 
          utilizada para gerar impacto social positivo.
        </p>
      </section>
    </div>
  );
}

export default Sobre;