import React from 'react';
import fotoPerfil from '../assets/minha-foto.png'; 

function Home() {
  const estiloFoto = {
    width: '320px',
    height: '320px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '10px solid #ccc',
    marginBottom: '15px'
  };

  return (
    <div className="home-container" style={{ padding: '20px', textAlign: 'center' }}>
      
      <img src={fotoPerfil} alt="Foto de Albert Santos" style={estiloFoto} />
      
      <h1>Olá! Sou o Albert Santos </h1>
      <p style={{ textAlign: 'left' }}>
        Estudante de <strong>Sistemas de Informação</strong> (CIn-UFPE) e Técnico em <strong>Redes de Computadores</strong>. 
        Sou apaixonado por engenharia de software e movido pela curiosidade de entender como os sistemas funcionam e como podemos usá-los para resolver problemas reais.
      </p>
      
      <p style={{ textAlign: 'left' }}>
        Minha trajetória une o sólido entendimento de infraestrutura (da minha base em redes) com o desenvolvimento web. 
        Tenho experiência prática com <strong>HTML, CSS, JavaScript, React, Python, Assembly e IoT</strong>.
      </p>

      <div style={{ textAlign: 'left' }}>
        <h2>🚀 Projetos em Destaque</h2>
        <ul>
          <li><strong>Stayfe (CAD):</strong> Plataforma web para mapeamento de riscos e segurança local.</li>
          <li><strong>StrangerTrings (IP):</strong> Jogo 2D em Python utilizando (POO) inspirado em Stranger Things se passando no CIN.</li>
          <li><strong>SafTrack (SD):</strong> Simulador físico de cofre programado em Assembly.</li>
          <li><strong>Alerta de Enchentes (IoT):</strong> Monitoramento em tempo real com Arduino.</li>
        </ul>

        <h2>🎯 Objetivo Profissional</h2>
        <p>
          Busco oportunidades em <strong>Engenharia de Software</strong> para construir sistemas eficientes e evoluir junto a equipes experientes.
        </p>
        <h2>📞 Contatos: </h2>
        <p>
          <li><strong>Email: ass13@ufpe.br</strong></li>
          <li><strong>LinkedIn: <a href="https://www.linkedin.com/in/albert-santos-01a6982b0/" target="_blank" rel="noopener noreferrer">linkedin.com/in/albert-santos-01a6982b0/</a></strong></li>
          <li><strong>GitHub: <a href="https://github.com/ass13-jpg" target="_blank" rel="noopener noreferrer">github.com/ass13-jpg</a></strong></li>
          <li><strong>Tel: (81) 99372-5164</strong></li>
        </p>
      </div>
    </div>
  );
}

export default Home;