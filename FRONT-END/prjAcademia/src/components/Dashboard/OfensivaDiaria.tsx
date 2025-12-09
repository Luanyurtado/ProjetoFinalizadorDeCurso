import React, { useEffect, useState } from "react";
import "./OfensivaDiaria.css";

interface OfensivaData {
  contador: number;
  ultimoTreino: string;
  ativa: boolean;
  usuario?: string;
  dataAtualizacao?: string;
}

const OfensivaDiaria: React.FC = () => {
  const [streak, setStreak] = useState(0);
  const [ultimoDia, setUltimoDia] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    carregarOfensiva();
  }, []);

  const carregarOfensiva = () => {
    console.log("🔍 OfensivaDiaria - Buscando dados...");
    
    // PRIMEIRO: Tenta carregar do NOVO sistema (ofensivaData)
    const dadosNovos = localStorage.getItem("ofensivaData");
    console.log("📊 OfensivaDiaria - Dados novos encontrados:", !!dadosNovos);
    
    if (dadosNovos) {
      try {
        const ofensivaData: OfensivaData = JSON.parse(dadosNovos);
        console.log("✅ OfensivaDiaria - Dados novos:", ofensivaData);
        
        setStreak(ofensivaData.contador || 0);
        setUltimoDia(ofensivaData.ultimoTreino);
      } catch (error) {
        console.error("❌ OfensivaDiaria - Erro ao parsear dados novos:", error);
      }
    } else {
      // FALLBACK: Tenta carregar do sistema ANTIGO (ofensiva)
      console.log("🔄 OfensivaDiaria - Usando fallback para sistema antigo");
      const dadosAntigos = localStorage.getItem("ofensiva");
      console.log("📊 OfensivaDiaria - Dados antigos encontrados:", !!dadosAntigos);
      
      if (dadosAntigos) {
        try {
          const { streak, ultimoDia } = JSON.parse(dadosAntigos);
          setStreak(streak);
          setUltimoDia(ultimoDia);
        } catch (error) {
          console.error("❌ OfensivaDiaria - Erro ao parsear dados antigos:", error);
        }
      } else {
        console.log("❌ OfensivaDiaria - Nenhum dado encontrado");
      }
    }
    
    setCarregando(false);
  };

  // Atualiza automaticamente quando evento é disparado
  useEffect(() => {
    const atualizar = () => {
      console.log("🔄 OfensivaDiaria - Evento recebido, atualizando...");
      carregarOfensiva();
    };

    window.addEventListener("ofensivaAtualizada", atualizar);
    window.addEventListener("storage", atualizar); // Também escuta mudanças diretas no localStorage
    
    return () => {
      window.removeEventListener("ofensivaAtualizada", atualizar);
      window.removeEventListener("storage", atualizar);
    };
  }, []);

  const hoje = new Date().toDateString(); // Mudei para toDateString() para compatibilidade
  const diasSemana = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

  // Calcula quais dias mostrar como ativos
  const getDiasAtivos = () => {
    const hojeIndex = new Date().getDay();
    const diasAtivos = [];
    
    for (let i = 0; i < 7; i++) {
      const diaIndex = (hojeIndex - i + 7) % 7;
      const dia = diasSemana[diaIndex];
      const estaAtivo = i < streak;
      diasAtivos.unshift({ dia, ativo: estaAtivo });
    }
    
    return diasAtivos;
  };

  if (carregando) {
    return (
      <div className="ofensiva-container">
        <div className="ofensiva-top">
          <span className="emoji">⏳</span>
          <h2>Carregando ofensiva...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="ofensiva-container">
      <div className="ofensiva-top">
        <span className="emoji">🔥</span>
        <h2>{streak} dia{streak !== 1 ? "s" : ""} de ofensiva!</h2>
      </div>

      <div className="semana-box">
        {getDiasAtivos().map(({ dia, ativo }, index) => (
          <div
            key={dia}
            className={`dia ${ativo ? "ativo" : ""} ${index === 6 ? "hoje" : ""}`}
            title={index === 6 ? "Hoje" : dia}
          >
            {dia}
            {index === 6 && <div className="indicador-hoje">•</div>}
          </div>
        ))}
      </div>

      {ultimoDia === hoje ? (
        <p className="concluido">✅ Ofensiva mantida hoje!</p>
      ) : streak > 0 ? (
        <p className="alerta">⚡ Complete um treino para {streak + 1} dias!</p>
      ) : (
        <p className="pendente">🏁 Inicie sua ofensiva hoje!</p>
      )}

      {/* Debug info */}
      <div style={{ 
        fontSize: '10px', 
        color: '#666', 
        textAlign: 'center', 
        marginTop: '10px' 
      }}>
        Último: {ultimoDia || 'Nunca'} | Hoje: {new Date().toDateString()}
      </div>
    </div>
  );
};

export default OfensivaDiaria;