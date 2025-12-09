import React, { useState } from "react";
import "../Treino/ExerciciosCard.css";

interface Exercicio {
  id: number;
  nome: string;
  tipo: "livre" | "maquina" | "halteres" | "barra";
  imagem: string;
  series: number;
  repeticoes: number;
  mapaPosicao?: { x: number; y: number };
  descricao?: string;
  objetivo?: string;
}

interface ExercicioCardProps {
  exercicio: Exercicio;
  noCarrinho: boolean;
  onToggleCarrinho: () => void;
}

const ExercicioCard: React.FC<ExercicioCardProps> = ({ 
  exercicio, 
  noCarrinho, 
  onToggleCarrinho 
}) => {
  const [adicionado, setAdicionado] = useState(false);
  const [imagemErro, setImagemErro] = useState(false);

  const handleAddToCart = () => {
    try {
      // Pega o carrinho atual ou cria array vazio
      const carrinhoAtual = JSON.parse(localStorage.getItem("carrinho") || "[]");
      
      // Verifica se o exercício já está no carrinho
      const jaExiste = carrinhoAtual.some((item: Exercicio) => item.id === exercicio.id);

      if (!jaExiste) {
        // Adiciona o exercício como uma "série individual"
        const novaSerie = {
          nomeSerie: exercicio.nome, // Nome do exercício como nome da série
          exercicios: [exercicio] // Array com apenas este exercício
        };
        
        carrinhoAtual.push(novaSerie);
        localStorage.setItem("carrinho", JSON.stringify(carrinhoAtual));
        
        console.log("✅ Exercício adicionado ao carrinho:", exercicio.nome);
        console.log("📦 Carrinho atual:", carrinhoAtual);
      }

      // Atualiza contador do header
      window.dispatchEvent(new Event("storage"));

      // Chama a função da página pai
      onToggleCarrinho();
      
      // Feedback visual
      setAdicionado(true);
      setTimeout(() => setAdicionado(false), 2000);
      
    } catch (error) {
      console.error('Erro ao adicionar ao carrinho:', error);
    }
  };

  const handleImageError = () => {
    setImagemErro(true);
  };

  // Determina a classe do botão baseada no estado
  const getBotaoClassName = () => {
    if (adicionado) return "ec-btn ec-btn-adicionado";
    if (noCarrinho) return "ec-btn ec-btn-no-carrinho";
    return "ec-btn";
  };

  const getBotaoTexto = () => {
    if (adicionado) return "✅ Adicionado!";
    if (noCarrinho) return "✔ No Carrinho";
    return "🛒 Adicionar ao Carrinho";
  };

  return (
    <div className="ec-card">
      <div className="ec-img-wrapper">
        <img 
          className="ec-img"
          src={imagemErro ? "https://via.placeholder.com/400x250/0E1A2B/2b8fff?text=Exercício" : exercicio.imagem} 
          alt={exercicio.nome}
          onError={handleImageError}
        />
      </div>

      <div className="ec-info">
        {/* Cabeçalho - Estilo Supino Reto */}
        <div className="ec-header">
          <h2 className="ec-title">{exercicio.nome}</h2>
          <div className="ec-series">
            <strong>Séries: {exercicio.series} × {exercicio.repeticoes} repetições</strong>
          </div>
        </div>

        {/* Linha Divisória */}
        <div className="ec-divider"></div>

        {/* Seção Como Fazer - Estilo Supino Reto */}
        <div className="ec-section">
          <h3 className="ec-section-title">Como fazer:</h3>
          <ul className="ec-instructions">
            {exercicio.descricao ? (
              exercicio.descricao.split('\n').map((linha, index) => (
                <li key={index}>{linha.trim()}</li>
              ))
            ) : (
              <li>Descrição não disponível para este exercício.</li>
            )}
          </ul>
        </div>

        {/* Linha Divisória */}
        <div className="ec-divider"></div>

        {/* Seção Objetivo - Estilo Supino Reto */}
        <div className="ec-section">
          <h3 className="ec-section-title">Objetivo:</h3>
          <p className="ec-goal-text">
            {exercicio.objetivo || "Fortalecer os músculos envolvidos no exercício."}
          </p>
        </div>

        {/* Ações - Estilo Supino Reto */}
        <div className="ec-actions">
          <span className="ec-tipo-badge">
            {exercicio.tipo.charAt(0).toUpperCase() + exercicio.tipo.slice(1)}
          </span>
          
          <button 
            className={getBotaoClassName()}
            onClick={handleAddToCart}
            disabled={adicionado || noCarrinho}
          >
            {getBotaoTexto()}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExercicioCard;