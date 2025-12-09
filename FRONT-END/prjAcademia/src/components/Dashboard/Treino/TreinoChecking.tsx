// src/components/Dashboard/TreinoChecking.tsx
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import type { Exercicio } from "../Treino/TreinosPage";
import "../Treino/TreinoCheking.css";

interface LocationState {
  serie: Exercicio[];
  nomeSerie: string;
}

const TreinoChecking: React.FC = () => {
  const navigate = useNavigate(); 
  const location = useLocation();
  const state = location.state as LocationState | null;

  const [serie, setSerie] = useState<Exercicio[]>([]);
  const [nomeSerie, setNomeSerie] = useState("");
  const [concluidos, setConcluidos] = useState<number[]>([]);
  const [concluida, setConcluida] = useState(false);

  // 🔹 Carrega a série e define o progresso inicial
  useEffect(() => {
    if (state?.serie) {
      setSerie(state.serie);
      setNomeSerie(state.nomeSerie);

      // 🔸 Se não houver progresso salvo, começa com tudo em branco
      const progressoSalvo = localStorage.getItem(`progresso_${state.nomeSerie}`);
      if (progressoSalvo) {
        setConcluidos(JSON.parse(progressoSalvo));
      } else {
        // nenhum marcado inicialmente
        setConcluidos([]);
        localStorage.setItem(`progresso_${state.nomeSerie}`, JSON.stringify([]));
      }
    } else {
      navigate("/categorias");
    }
  }, [state, navigate]);

  // 🔹 Marca/desmarca exercícios concluídos
  const toggleConcluido = (id: number) => {
    const novos = concluidos.includes(id)
      ? concluidos.filter((i) => i !== id)
      : [...concluidos, id];

    setConcluidos(novos);
    localStorage.setItem(`progresso_${nomeSerie}`, JSON.stringify(novos));
  };

  // 🔹 Verifica se todos estão concluídos
  useEffect(() => {
    setConcluida(serie.length > 0 && concluidos.length === serie.length);
  }, [concluidos, serie]);

  // 🔹 FUNÇÃO ATUALIZADA: Finaliza série e conta na ofensiva
  const concluirSerie = () => {
    const user = localStorage.getItem("usuarioLogado") || "defaultUser";
    const userEmail = localStorage.getItem("usuarioEmail") || "default";

    // 1. Salva no histórico de séries concluídas
    const historico = JSON.parse(localStorage.getItem(`seriesConcluidas_${user}`) || "[]");
    if (!historico.includes(nomeSerie)) {
      historico.push(nomeSerie);
      localStorage.setItem(`seriesConcluidas_${user}`, JSON.stringify(historico));
    }

    // 2. ATUALIZA A OFENSIVA - INCREMENTA O CONTADOR
    const ofensivaAtual = JSON.parse(localStorage.getItem("ofensivaData") || "{}");
    
    // Se é a primeira série do dia, incrementa o contador
    const hoje = new Date().toDateString();
    const ultimoTreino = ofensivaAtual.ultimoTreino;
    
    if (ultimoTreino !== hoje) {
      // Novo dia, incrementa o contador
      const novoContador = (ofensivaAtual.contador || 0) + 1;
      
      const novaOfensivaData = {
        contador: novoContador,
        ultimoTreino: hoje,
        ativa: true,
        usuario: userEmail,
        dataAtualizacao: new Date().toISOString()
      };
      
      localStorage.setItem("ofensivaData", JSON.stringify(novaOfensivaData));
      
      console.log(`🎯 Ofensiva atualizada: ${novoContador} dias consecutivos`);
    } else {
      console.log("✅ Série concluída, mas ofensiva já contabilizada hoje");
    }

    // 3. Salva detalhes do treino concluído
    const treinosConcluidos = JSON.parse(localStorage.getItem("treinosConcluidos") || "[]");
    treinosConcluidos.push({
      serie: nomeSerie,
      data: new Date().toISOString(),
      exercicios: serie.length,
      usuario: userEmail
    });
    localStorage.setItem("treinosConcluidos", JSON.stringify(treinosConcluidos));

    alert(`🎉 Série "${nomeSerie}" concluída com sucesso!\n✅ Ofensiva atualizada!`);

    // 4. Ao concluir, limpa os checkboxes para próxima vez
    localStorage.removeItem(`progresso_${nomeSerie}`);

    // 5. Navega de volta para o dashboard (onde a ofensiva será mostrada)
    navigate("/dashboard");
  };

  // 🔹 Função para visualizar dados da ofensiva (para debug)
  const verOfensiva = () => {
    const ofensivaData = localStorage.getItem("ofensivaData");
    console.log("📊 Dados da Ofensiva:", ofensivaData ? JSON.parse(ofensivaData) : "Nenhum dado");
    
    if (ofensivaData) {
      const data = JSON.parse(ofensivaData);
      alert(`Ofensiva atual:\n${data.contador} dias consecutivos\nÚltimo treino: ${new Date(data.ultimoTreino).toLocaleDateString()}`);
    }
  };

  if (!serie.length) {
    return <p>Carregando série...</p>;
  }

  return (
    <div className="treino-checking-page">
      <header className="header">
        <button className="voltar-btn" onClick={() => navigate(-1)}>
          ⬅
        </button>
        <h2>{nomeSerie}</h2>
        
        {/* Botão de debug para ver ofensiva */}
        <button 
          className="debug-btn" 
          onClick={verOfensiva}
          style={{
            background: 'transparent',
            border: '1px solid #3DA9FC',
            color: '#3DA9FC',
            padding: '5px 10px',
            borderRadius: '5px',
            fontSize: '12px',
            marginLeft: '10px'
          }}
        >
          📊 Ofensiva
        </button>
      </header>

      <div className="exercicios-list">
        {serie.map((exe) => (
          <div
            key={exe.id}
            className={`exercicio-wrapper ${concluidos.includes(exe.id) ? "feito" : ""}`}
          >
            <label className="check-container">
              <input
                type="checkbox"
                checked={concluidos.includes(exe.id)}
                onChange={() => toggleConcluido(exe.id)}
              />
              <span className="checkmark"></span>
            </label>

            <div className="exercicio-card">
              <img src={exe.imagem} alt={exe.nome} className="exercicio-img" />
              <div className="info">
                <h3>{exe.nome}</h3>
                <p><strong>Tipo:</strong> {exe.tipo}</p>
                <p><strong>Séries:</strong> {exe.series}</p>
                <p><strong>Repetições:</strong> {exe.repeticoes}</p>
                <p className="descricao">{exe.descricao}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {concluida && (
        <div className="concluir-section">
          <p className="parabens-text">🎉 Parabéns! Você completou todos os exercícios!</p>
          <button className="btn-concluir-serie" onClick={concluirSerie}>
            ✅ Concluir Série e Atualizar Ofensiva
          </button>
        </div>
      )}

      {/* Barra de progresso */}
      <div className="progresso-container">
        <div className="progresso-text">
          Progresso: {concluidos.length}/{serie.length} exercícios
        </div>
        <div className="progresso-bar">
          <div 
            className="progresso-fill"
            style={{ width: `${(concluidos.length / serie.length) * 100}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default TreinoChecking;