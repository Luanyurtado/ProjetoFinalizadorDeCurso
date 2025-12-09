import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import "./TreinosPages.css";
import ExercicioCard from "./ExercicioCard";
import { exercicioImagens } from "./exercicioImagens";
import axios from 'axios';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faShoppingCart } from "@fortawesome/free-solid-svg-icons";

function getImagem(nome: string): string {
  return exercicioImagens[nome] || "https://via.placeholder.com/700x350?text=Imagem+Indisponível";
}

export interface Exercicio {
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

export interface Serie {
  id: string;
  nome: string;
  exercicios: Exercicio[];
}

export interface Categoria {
  id: string;
  nome: string;
  imagem: string;
  series: Serie[];
}

const TreinosPage: React.FC = () => {
  const navigate = useNavigate();
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [categoriaAtiva, setCategoriaAtiva] = useState<Categoria | null>(null);
  const [serieAtiva, setSerieAtiva] = useState<Serie | null>(null);
  const [carrinho, setCarrinho] = useState<Exercicio[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchExercicios = async () => {
    try {
      setLoading(true);
      setError('');
      
      console.log("🔍 Buscando exercícios de: http://localhost:8080/exercicios");
      
      const response = await axios.get('http://localhost:8080/exercicios', {
        timeout: 5000
      });
      
      console.log("✅ Dados recebidos do backend:", response.data);
      
      if (response.data && Array.isArray(response.data)) {
        const categoriasAdaptadas = adaptarDadosExercicios(response.data);
        setCategorias(categoriasAdaptadas);
      } else {
        console.warn("⚠️ Dados recebidos não são um array:", response.data);
        setCategorias([]);
      }
      
    } catch (err: any) {
      console.error('❌ Erro ao carregar exercícios:', err);
      
      if (err.code === 'ERR_NETWORK') {
        setError('Servidor não está respondendo. Verifique se o backend está rodando na porta 8080.');
      } else if (err.code === 'ERR_BAD_REQUEST' || err.response?.status === 404) {
        setError('Endpoint não encontrado. Verifique a URL do backend.');
      } else {
        setError(`Erro ao carregar exercícios: ${err.message}`);
      }
      
      setCategorias([]);
    } finally {
      setLoading(false);
    }
  };

  const adaptarDadosExercicios = (exercicios: any[]): Categoria[] => {
    if (!exercicios || exercicios.length === 0) {
      return [];
    }

    console.log("🔄 Adaptando dados do backend:", exercicios);

    const exerciciosPorCategoria: { [key: string]: Exercicio[] } = {};

    exercicios.forEach((ex, index) => {
      const categoria = ex.categoria || "Geral";
      
      if (!exerciciosPorCategoria[categoria]) {
        exerciciosPorCategoria[categoria] = [];
      }

      exerciciosPorCategoria[categoria].push({
        id: ex._id || ex.id || index,
        nome: ex.nome || "Exercício sem nome",
        tipo: ex.tipo || "livre",
        imagem: ex.imagem || getImagem(ex.nome),
        series: ex.series || 3,
        repeticoes: ex.repeticoes || 10,
        descricao: ex.descricao,
        objetivo: ex.objetivo
      });
    });

    const categoriasAdaptadas: Categoria[] = Object.entries(exerciciosPorCategoria).map(([categoriaNome, exerciciosDaCategoria], index) => ({
      id: `categoria-${index}`,
      nome: categoriaNome,
      imagem: getImagemCategoria(categoriaNome),
      series: [
        {
          id: `serie-${index}`,
          nome: `Série ${categoriaNome}`,
          exercicios: exerciciosDaCategoria
        }
      ]
    }));

    return categoriasAdaptadas;
  };

  const getImagemCategoria = (categoria: string): string => {
    const imagens: { [key: string]: string } = {
      'Peito': 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg',
      'Pernas': 'https://images.pexels.com/photos/2294361/pexels-photo-2294361.jpeg',
      'Costas': 'https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg',
      'Braços': 'https://images.pexels.com/photos/2294363/pexels-photo-2294363.jpeg',
      'Ombro': 'https://images.pexels.com/photos/3757374/pexels-photo-3757374.jpeg',
      'Abdomem': 'https://images.pexels.com/photos/7674530/pexels-photo-7674530.jpeg'
    };

    return imagens[categoria] || 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg';
  };

  useEffect(() => {
    fetchExercicios();
  }, []);

  const toggleCarrinho = useCallback((exercicio: Exercicio) => {
    setCarrinho((atual) => {
      const existe = atual.find((e) => e.id === exercicio.id);
      if (existe) {
        return atual.filter((e) => e.id !== exercicio.id);
      } else {
        return [...atual, exercicio];
      }
    });
  }, []);

  const tentarNovamente = () => {
    fetchExercicios();
  };

  if (loading) return <div className="loading">Carregando exercícios...</div>;
  
  if (error) {
    return (
      <div className="treinos-page">
        <div className="error-container">
          <h2>Erro de Conexão</h2>
          <p>{error}</p>
          <button onClick={tentarNovamente} className="tentar-novamente-btn">
            Tentar Novamente
          </button>
          <div className="dicas">
            <h3>Para resolver:</h3>
            <ul>
              <li>✅ Endpoint correto: <code>http://localhost:8080/exercicios</code></li>
              <li>✅ Backend está respondendo</li>
              <li>🔍 Verifique se há exercícios cadastrados</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  if (categorias.length === 0) {
    return (
      <div className="treinos-page">
        <h2>Treinos</h2>
        <div className="sem-treinos">
          <p>Nenhum exercício cadastrado ainda.</p>
          <p>O administrador precisa cadastrar exercícios no sistema.</p>
          <button onClick={tentarNovamente} className="atualizar-btn">
            Atualizar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="treinos-page">

      {/* 1. Tela principal (Categorias) */}
      {!categoriaAtiva && (
        <>
          <div className="header">
            {/* 🔹 SUBSTITUIÇÃO 1: Voltar para o Dashboard */}
            <div className="back-icon" onClick={() => navigate("/dashboard")}>
              <FontAwesomeIcon icon={faArrowLeft} />
            </div>
          </div>
          
          <h2>Treinos</h2>
          <div className="categorias-grid">
            {categorias.map((cat) => (
              <button
                key={cat.id}
                className="categoria-card"
                onClick={() => setCategoriaAtiva(cat)}
              >
                <img src={cat.imagem} alt={cat.nome} />
                <span>{cat.nome}</span>
              </button>
            ))}
          </div>
        </>
      )}

      {/* 2. Detalhe da Categoria (Lista de Séries) */}
      {categoriaAtiva && !serieAtiva && (
        <div className="categoria-detalhe">
          <header className="header">
            {/* 🔹 SUBSTITUIÇÃO 2.1: Voltar para a Lista de Categorias */}
            <div className="back-icon" onClick={() => setCategoriaAtiva(null)}>
              <FontAwesomeIcon icon={faArrowLeft} />
            </div>
            <h2>{categoriaAtiva.nome}</h2>
          </header>

          <div className="imagem-capa">
            <img src={categoriaAtiva.imagem} alt={categoriaAtiva.nome} />
            <div className="overlay">
              <h3>Comece a montar seu treino</h3>
            </div>
          </div>

          <div className="series-list">
            {categoriaAtiva.series.map((serie) => (
              <div key={serie.id} className="serie-item">
                <button className="serie-card" onClick={() => setSerieAtiva(serie)}>
                  {serie.nome}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. Detalhe da Série (Lista de Exercícios) */}
      {serieAtiva && (
        <div className="serie-detalhe">
          <header className="header">
            {/* 🔹 SUBSTITUIÇÃO 3.1: Voltar para a Lista de Séries */}
            <div className="back-icon" onClick={() => setSerieAtiva(null)}>
              <FontAwesomeIcon icon={faArrowLeft} />
            </div>
            <h2>{serieAtiva.nome}</h2>
            {/* 🔹 SUBSTITUIÇÃO 3.2: Botão para Navegar para o Carrinho */}
            <button 
              className="carrinho-btn grande"
              onClick={() => navigate("/carrinho")}
              title="Ir para o Carrinho de Exercícios"
            >
              <FontAwesomeIcon icon={faShoppingCart} /> Ir para o Carrinho
            </button>
          </header>

          <div className="exercicios-list">
            {serieAtiva.exercicios.map((exe) => (
              <ExercicioCard
                key={exe.id}
                exercicio={exe}
                noCarrinho={!!carrinho.find((e) => e.id === exe.id)}
                onToggleCarrinho={() => toggleCarrinho(exe)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TreinosPage;