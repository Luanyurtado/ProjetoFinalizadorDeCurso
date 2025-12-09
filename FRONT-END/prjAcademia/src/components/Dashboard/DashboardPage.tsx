import React, { useState } from "react";
import { Link } from "react-router-dom";
import UserProfile from "./UserProfile";
import GymMap from "../GymMap";
import TreinosPage from "../Dashboard/Treino/TreinosPage";
import CarrinhoExercicios from "./CarrinhoPage";
import OfensivaDiaria from "./OfensivaDiaria";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faDumbbell, 
  faCalendar, 
  faHome, 
  faShoppingCart, 
  faMap 
} from "@fortawesome/free-solid-svg-icons";
import "./Dashboard.css";
import Logo from "../../assets/LogoSyberGym.png"

// ---------- Tipos para as Aulas ----------
interface AulaHoje {
  id: number;
  nome: string;
  horario: string;
  instrutor: string;
  vagas: number;
  duracao: string;
  imagem: string;
}

const DashboardPage: React.FC = () => {
  const [menuAberto, setMenuAberto] = useState(false);

  const diasSemana = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
  const hoje = diasSemana[new Date().getDay()];

  // ---------- Aulas de Hoje ----------
  const aulasHoje: AulaHoje[] = (() => {
    const aulasPorDia = {
      segunda: [
        { id: 1, nome: "Musculação", horario: "07:00", instrutor: "Carlos Andrade", vagas: 15, duracao: "60 min", imagem: "/images/musculacao.jpg" },
        { id: 2, nome: "Spinning", horario: "08:30", instrutor: "Paula Ribeiro", vagas: 12, duracao: "50 min", imagem: "/images/spinning.jpg" },
      ],
      terça: [
        { id: 3, nome: "Funcional", horario: "10:00", instrutor: "Ricardo Lima", vagas: 8, duracao: "45 min", imagem: "/images/funcional.jpg" },
        { id: 4, nome: "Pilates", horario: "15:00", instrutor: "Fernanda Costa", vagas: 5, duracao: "60 min", imagem: "/images/pilates.jpg" },
      ],
      quarta: [
        { id: 5, nome: "Yoga", horario: "07:00", instrutor: "Beatriz Nogueira", vagas: 10, duracao: "70 min", imagem: "/images/yoga.jpg" },
        { id: 6, nome: "Cross Training", horario: "18:00", instrutor: "Daniel Souza", vagas: 7, duracao: "50 min", imagem: "/images/crossfit.jpg" },
      ],
      quinta: [
        { id: 7, nome: "Zumba", horario: "09:00", instrutor: "Mariana Lopes", vagas: 18, duracao: "55 min", imagem: "/images/zumba.jpg" },
        { id: 8, nome: "Alongamento", horario: "17:30", instrutor: "Fernanda Costa", vagas: 12, duracao: "40 min", imagem: "/images/alongamento.jpg" },
      ],
      sexta: [
        { id: 9, nome: "Treino HIIT", horario: "07:30", instrutor: "Ricardo Lima", vagas: 9, duracao: "45 min", imagem: "/images/hiit.jpg" },
        { id: 10, nome: "Pilates", horario: "15:00", instrutor: "Fernanda Costa", vagas: 6, duracao: "60 min", imagem: "/images/pilates.jpg" },
      ],
      sábado: [
        { id: 11, nome: "Funcional Outdoor", horario: "09:00", instrutor: "Carlos Andrade", vagas: 14, duracao: "50 min", imagem: "/images/funcional-outdoor.jpg" },
        { id: 12, nome: "Yoga Relax", horario: "10:30", instrutor: "Beatriz Nogueira", vagas: 11, duracao: "60 min", imagem: "/images/yoga-relax.jpg" },
      ],
      domingo: [
        { id: 13, nome: "Alongamento", horario: "09:30", instrutor: "Fernanda Costa", vagas: 16, duracao: "40 min", imagem: "/images/alongamento.jpg" },
      ],
    };

    return aulasPorDia[hoje as keyof typeof aulasPorDia] || [];
  })();

  // ---------- Componente ClassCard ----------
  const ClassCard: React.FC<{
    title: string;
    time: string;
    instructor: string;
    spots: number;
    image: string;
    duration: string;
  }> = ({ title, time, instructor, spots, image, duration }) => {
    return (
      <div className="dashboard-aula-card">
        <div className="dashboard-aula-img-container">
          <img 
            src={image} 
            alt={title}
            className="dashboard-aula-img"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "https://via.placeholder.com/300x180/1a2a3a/3da9fc?text=Aula+" + encodeURIComponent(title);
            }}
          />
          <div className="dashboard-aula-img-overlay"></div>
          <div className="dashboard-aula-time">{time}</div>
        </div>
        
        <div className="dashboard-aula-info">
          <h3>{title}</h3>
          <p>👤 {instructor}</p>
          <div className="dashboard-aula-meta">
            <span className="dashboard-meta-icon">⏱️ {duration}</span>
            <span className="dashboard-meta-icon">👥 {spots} vagas</span>
          </div>
          <button className="dashboard-inscrever-btn">
            Inscrever-se
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="dashboard-modern">
      {/* ====== HEADER ====== */}
      <header className="dashboard-header">
        <div className="header-logo-container">
          <img
            src={Logo}
            alt="Logo Chrysalide"
            className="logo-chrysalide"
            onClick={() => setMenuAberto(true)}
          />
        </div>
        <UserProfile />
      </header>

      {/* ====== MENU LATERAL ====== */}
      <aside className={`sidebar-menu ${menuAberto ? "aberta" : ""}`}>
        <button className="fechar-menu" onClick={() => setMenuAberto(false)}>
          ✕
        </button>
        <h2>Menu</h2>
        <nav>
          <ul>
            <li><a href="#sobre">Sobre Nós</a></li>
            <li><a href="#configuracoes">Configurações</a></li>
            <li><a href="#objetivo">Objetivo da Empresa</a></li>
          </ul>
        </nav>
      </aside>

      {menuAberto && (
        <div 
          className="overlay" 
          onClick={() => setMenuAberto(false)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.5)',
            zIndex: 1000
          }}
        ></div>
      )}

      {/* ====== OFENSIVA DIARIA ====== */}
      {/* ⚠️ VERIFIQUE SE ESTE COMPONENTE ESTÁ CONTANDO OFENSIVA AUTOMATICAMENTE */}
      <OfensivaDiaria />

      {/* ====== TÍTULOS ====== */}
      <div className="TitulosHeader">
        <h1>
          Hoje é <span>{hoje.charAt(0).toUpperCase() + hoje.slice(1)}</span>
        </h1>
        <p>
          Confira as aulas de hoje na <span>CYBERGYM</span>!!!
        </p>
      </div>

      {/* ====== LISTA DE AULAS ====== */}
      {/*<div className="dashboard-cards-container">
        {aulasHoje.length > 0 ? (
          aulasHoje.map((aula) => (
            <ClassCard
              key={aula.id}
              title={aula.nome}
              time={aula.horario}
              instructor={aula.instrutor}
              spots={aula.vagas}
              image={aula.imagem}
              duration={aula.duracao}
            />
          ))
        ) : (
          <div className="dashboard-sem-aulas">
            <p>Nenhuma aula disponível hoje 💤</p>
            <p className="dashboard-sem-aulas-desc">
              Descanse ou faça um treino personalizado!
            </p>
          </div>
        )}
      </div> */}

      {/* ====== NAV INFERIOR ====== */}
      <nav className="bottom-nav">
        <Link to="/treinos" title="Treinos">
          <button>
            <FontAwesomeIcon icon={faDumbbell} />
          </button>
        </Link>
        
        <Link to="/calendar" title="Calendário">
          <button>
            <FontAwesomeIcon icon={faCalendar} />
          </button>
        </Link>

        <Link to="/dashboard" title="Dashboard">
          <button className="add-btn">
            <FontAwesomeIcon icon={faHome} />
          </button>
        </Link>

        <Link to="/carrinho" title="Carrinho">
          <button>
            <FontAwesomeIcon icon={faShoppingCart} />
          </button>
        </Link>

        <Link to="/mapa" title="Mapa">
          <button>
            <FontAwesomeIcon icon={faMap} />
          </button>
        </Link>
      </nav>
    </div>
  );
};

export default DashboardPage;