import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './welcome.css';
import logo from '../assets/LogoSyberGym.png';
import gymVideo from '../assets/video.mp4';

const WelcomePage = () => {
  const [loaded, setLoaded] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleStart = () => {
    navigate('/login');
  };

  return (
    <div className={`welcome-page-container ${loaded ? 'loaded' : ''}`}>
      {/* Vídeo de fundo como foco principal */}
      <video className="welcome-page-video" autoPlay loop muted playsInline>
        <source src={gymVideo} type="video/mp4" />
        Seu navegador não suporta vídeo HTML5.
      </video>
      
      {/* Overlay sutil */}
      <div className="welcome-page-overlay"></div>
      
      {/* Conteúdo discreto */}
      <div className="welcome-page-content">
        <div className="welcome-page-logo-container">
          <img src={logo} alt="SyberGym" className="welcome-page-logo" />
        </div>
        
        <h1 className="welcome-page-title">
          Bem-vindo ao <span>SyberGym</span>
        </h1>
        
        <p className="welcome-page-description">
          Tecnologia e performance unidas para transformar seu corpo. 
          Sua jornada fitness começa aqui.
        </p>
        
        <div className="welcome-page-button-container">
          <button className="welcome-page-button" onClick={handleStart}>
            Começar
          </button>
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;