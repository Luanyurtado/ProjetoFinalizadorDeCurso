import React, { useEffect, useState } from "react";
import type { Exercicio } from "../Dashboard/Treino/TreinosPage";
import "../Dashboard/CarrinhoExercicios.css";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";

interface SerieCarrinho {
  nomeSerie: string;
  exercicios: Exercicio[];
}

interface Usuario {
  id: number;
  nome: string;
  email: string;
}

interface OfensivaData {
  contador: number;
  ultimoTreino: string;
  ativa: boolean;
  usuario: string;
  dataAtualizacao: string;
}

const CarrinhoPage: React.FC = () => {
  const [carrinho, setCarrinho] = useState<SerieCarrinho[]>([]);
  const [usuarioLogado, setUsuarioLogado] = useState<Usuario | null>(null);
  const [carregando, setCarregando] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const inicializarPagina = async () => {
      setCarregando(true);
      await buscarUsuarioLogado();
      carregarCarrinho();
      setCarregando(false);
    };

    inicializarPagina();
  }, []);

  // ✅ CARREGAR CARRINHO
  const carregarCarrinho = () => {
    console.log("🔍 Buscando carrinho do localStorage...");
    const dados = localStorage.getItem("carrinho");
    
    if (dados) {
      try {
        const carrinhoParseado = JSON.parse(dados);
        if (Array.isArray(carrinhoParseado) && carrinhoParseado.length > 0) {
          console.log("🛒 Carrinho carregado:", carrinhoParseado);
          setCarrinho(carrinhoParseado);
        } else {
          setCarrinho([]);
        }
      } catch (error) {
        console.error("❌ Erro ao carregar carrinho:", error);
        setCarrinho([]);
      }
    } else {
      setCarrinho([]);
    }
  };

  // ✅ BUSCAR USUÁRIO LOGADO
  const buscarUsuarioLogado = async () => {
    try {
      console.log('🔍 BUSCANDO USUÁRIO LOGADO...');
      
      const usuarioSalvo = localStorage.getItem("usuarioLogado");
      if (usuarioSalvo) {
        try {
          const usuario = JSON.parse(usuarioSalvo);
          console.log('✅ Usuário do localStorage:', usuario);
          setUsuarioLogado(usuario);
          return;
        } catch (e) {
          console.log('❌ Usuário salvo inválido');
        }
      }

      const emailLogado = localStorage.getItem('usuarioEmail');
      console.log('📧 Email do usuário logado:', emailLogado);
      
      if (!emailLogado) {
        console.log('❌ Nenhum usuário logado encontrado');
        return;
      }

      const response = await fetch('http://localhost:8080/treinos/usuarios');
      if (response.ok) {
        const todosUsuarios = await response.json();
        
        const usuarioEncontrado = todosUsuarios.find((usuario: Usuario) => 
          usuario.email === emailLogado
        );
        
        if (usuarioEncontrado) {
          console.log('✅ Usuário encontrado na API:', usuarioEncontrado);
          setUsuarioLogado(usuarioEncontrado);
          localStorage.setItem("usuarioLogado", JSON.stringify(usuarioEncontrado));
        }
      }
    } catch (error) {
      console.error('Erro ao buscar usuário:', error);
    }
  };

  // ✅ ATUALIZAR CARRINHO NO LOCALSTORAGE
  useEffect(() => {
    if (!carregando && carrinho.length > 0) {
      console.log("💾 Salvando carrinho no localStorage:", carrinho);
      localStorage.setItem("carrinho", JSON.stringify(carrinho));
    }
  }, [carrinho, carregando]);

  // ✅ REMOVER SÉRIE DO CARRINHO
  const removerSerie = (index: number) => {
    const novoCarrinho = carrinho.filter((_, i) => i !== index);
    setCarrinho(novoCarrinho);
  };

  // ✅ REMOVER EXERCÍCIO ESPECÍFICO
  const removerExercicio = (serieIndex: number, exercicioIndex: number) => {
    const novoCarrinho = [...carrinho];
    novoCarrinho[serieIndex].exercicios.splice(exercicioIndex, 1);
    
    if (novoCarrinho[serieIndex].exercicios.length === 0) {
      novoCarrinho.splice(serieIndex, 1);
    }
    
    setCarrinho(novoCarrinho);
  };

  // ✅ VERIFICAR SE PODE CONTAR OFENSIVA HOJE
  const podeContarOfensivaHoje = (): boolean => {
    const ofensivaData = localStorage.getItem("ofensivaData");
    
    if (!ofensivaData) {
      console.log("🎯 Nenhuma ofensiva anterior - pode contar hoje");
      return true;
    }

    try {
      const ofensiva: OfensivaData = JSON.parse(ofensivaData);
      const hoje = new Date().toDateString();
      const ultimoTreinoDate = new Date(ofensiva.ultimoTreino).toDateString();
      
      console.log("📅 Verificando se pode contar ofensiva hoje:", {
        hoje,
        ultimoTreino: ofensiva.ultimoTreino,
        ultimoTreinoDate,
        jaTreiouHoje: hoje === ultimoTreinoDate
      });

      // Só pode contar se ainda não treinou hoje
      return hoje !== ultimoTreinoDate;
    } catch (error) {
      console.error("❌ Erro ao verificar ofensiva:", error);
      return true;
    }
  };

  // ✅ ATUALIZAR OFENSIVA (APENAS SE FOR DIA DIFERENTE)
  const atualizarOfensiva = (): { contador: number; ofensivaContada: boolean } => {
    const ofensivaData = localStorage.getItem("ofensivaData");
    const hoje = new Date();
    const dataFormatada = hoje.toDateString();
    
    let novaOfensiva: OfensivaData;
    let ofensivaContada = false;

    if (!ofensivaData) {
      // Primeira ofensiva
      novaOfensiva = {
        contador: 1,
        ultimoTreino: dataFormatada,
        ativa: true,
        usuario: usuarioLogado?.email || "unknown",
        dataAtualizacao: new Date().toISOString()
      };
      ofensivaContada = true;
      console.log("🎯 Primeira ofensiva criada:", novaOfensiva);
    } else {
      try {
        const ofensivaAtual: OfensivaData = JSON.parse(ofensivaData);
        const ultimoTreinoDate = new Date(ofensivaAtual.ultimoTreino).toDateString();
        
        if (dataFormatada === ultimoTreinoDate) {
          console.log("⏭️ Já treinou hoje, ofensiva mantida:", ofensivaAtual.contador);
          return { 
            contador: ofensivaAtual.contador, 
            ofensivaContada: false 
          };
        }

        // Nova ofensiva (dia diferente)
        novaOfensiva = {
          contador: ofensivaAtual.contador + 1,
          ultimoTreino: dataFormatada,
          ativa: true,
          usuario: usuarioLogado?.email || "unknown",
          dataAtualizacao: new Date().toISOString()
        };
        ofensivaContada = true;
        console.log("🔥 Nova ofensiva contada:", novaOfensiva);
      } catch (error) {
        console.error("❌ Erro ao processar ofensiva existente, criando nova");
        novaOfensiva = {
          contador: 1,
          ultimoTreino: dataFormatada,
          ativa: true,
          usuario: usuarioLogado?.email || "unknown",
          dataAtualizacao: new Date().toISOString()
        };
        ofensivaContada = true;
      }
    }

    localStorage.setItem("ofensivaData", JSON.stringify(novaOfensiva));
    return { 
      contador: novaOfensiva.contador, 
      ofensivaContada 
    };
  };

  // ✅ SALVAR TREINO NO BACK-END
  const salvarTreinoBackend = async () => {
    if (carrinho.length === 0) {
      alert('Carrinho vazio! Adicione exercícios antes de salvar.');
      return;
    }

    if (!usuarioLogado) {
      alert('❌ Nenhum usuário logado encontrado! Faça login primeiro.');
      return;
    }

    const nomeTreino = prompt(
      'Digite um nome para este treino:', 
      `Meu Treino - ${new Date().toLocaleDateString('pt-BR')}`
    );

    if (!nomeTreino) return;

    try {
      const treinoData = {
        nomeTreino: nomeTreino,
        dataRealizado: new Date().toISOString().split('T')[0],
        usuario: { 
          id: usuarioLogado.id
        },
        exercicios: carrinho.flatMap(serie => 
          serie.exercicios.map(exercicio => ({
            exercicio: {
              id: exercicio.id
            },
            series: exercicio.series || 3,
            repeticoes: exercicio.repeticoes || 12
          }))
        )
      };

      const response = await fetch('http://localhost:8080/treinos/salvar', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(treinoData)
      });

      const resultado = await response.text();

      if (response.ok) {
        alert(`✅ ${resultado}`);
      } else {
        alert(`❌ ${resultado}`);
      }

    } catch (error) {
      console.error('Erro:', error);
      alert('❌ Erro de conexão');
    }
  };

  // ✅ FINALIZAR TREINO (OFENSIVA CORRIGIDA - SÓ CONTA APÓS CONFIRMAÇÃO)
  const concluirDia = () => {
    if (carrinho.length === 0) {
      alert('❌ Carrinho vazio! Não é possível finalizar treino.');
      return;
    }

    const hoje = new Date();
    const dataFormatada = hoje.toDateString();
    const hora = hoje.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });

    // ✅ VERIFICAR SE JÁ TREINOU HOJE (APENAS PARA MENSAGEM INFORMATIVA)
    const podeContarHoje = podeContarOfensivaHoje();
    const ofensivaAtual = localStorage.getItem("ofensivaData");
    const contadorAtual = ofensivaAtual ? JSON.parse(ofensivaAtual).contador : 0;

    // ✅ MENSAGEM INICIAL
    let mensagemInicial = `🎉 Deseja finalizar o treino de hoje?\n\n`;
    
    if (podeContarHoje) {
      mensagemInicial += `🔥 **Ofensiva: ${contadorAtual + 1} dias consecutivos!**\n\n`;
    } else {
      mensagemInicial += `ℹ️ Você já treinou hoje. Ofensiva mantida: ${contadorAtual} dias\n\n`;
    }
    
    mensagemInicial += `Dados do treino:\n`;
    mensagemInicial += `• ${carrinho.length} série(s)\n`;
    mensagemInicial += `• ${carrinho.flatMap(s => s.exercicios).length} exercício(s)\n\n`;
    mensagemInicial += `Confirmar finalização?`;

    // ✅ PRIMEIRA CONFIRMAÇÃO - FINALIZAR TREINO
    const confirmarFinalizacao = window.confirm(mensagemInicial);
    
    if (!confirmarFinalizacao) {
      console.log("❌ Usuário cancelou a finalização do treino");
      return;
    }

    // ✅ SÓ ATUALIZA OFENSIVA SE O USUÁRIO CONFIRMOU
    const resultadoOfensiva = atualizarOfensiva();

    // ✅ SALVA DETALHES DO TREINO (APÓS CONFIRMAÇÃO)
    const treinosConcluidos = JSON.parse(localStorage.getItem("treinosConcluidos") || "[]");
    treinosConcluidos.push({
      data: dataFormatada,
      hora: hora,
      series: carrinho.map((s) => s.nomeSerie),
      exercicios: carrinho.flatMap(s => s.exercicios).length,
      ofensivaContada: resultadoOfensiva.ofensivaContada
    });
    localStorage.setItem("treinosConcluidos", JSON.stringify(treinosConcluidos));

    // ✅ PERGUNTA SE QUER LIMPAR CARRINHO (APÓS CONFIRMAR FINALIZAÇÃO)
    const mensagemLimpeza = resultadoOfensiva.ofensivaContada 
      ? `✅ Treino finalizado! Ofensiva: ${resultadoOfensiva.contador} dias!\n\nDeseja limpar o carrinho?`
      : `✅ Treino finalizado! Ofensiva mantida: ${resultadoOfensiva.contador} dias.\n\nDeseja limpar o carrinho?`;

    const deveLimpar = window.confirm(mensagemLimpeza);

    if (deveLimpar) {
      setCarrinho([]);
      localStorage.removeItem("carrinho");
      console.log("🗑️ Carrinho limpo após finalização");
    }

    // ✅ DISPARA EVENTO PARA ATUALIZAR OFENSIVA NA DASHBOARD
    window.dispatchEvent(new Event("ofensivaAtualizada"));
    
    // ✅ FEEDBACK FINAL E NAVEGAÇÃO
    if (resultadoOfensiva.ofensivaContada) {
      alert(`🎊 Parabéns! Ofensiva atualizada: ${resultadoOfensiva.contador} dias consecutivos!`);
    } else {
      alert(`💪 Treino registrado! Continue assim - ${resultadoOfensiva.contador} dias de ofensiva!`);
    }
    
    navigate("/dashboard");
  };

  // ✅ LIMPAR CARRINHO
  const limparCarrinho = () => {
    if (carrinho.length === 0) {
      alert('🗑️ Carrinho já está vazio!');
      return;
    }

    const confirmar = window.confirm(
      `Tem certeza que deseja limpar o carrinho?\n\n` +
      `Isso removerá ${carrinho.length} série(s) e ${carrinho.flatMap(s => s.exercicios).length} exercício(s).`
    );

    if (confirmar) {
      setCarrinho([]);
      localStorage.removeItem("carrinho");
      alert('🗑️ Carrinho limpo!');
    }
  };

  // ✅ MOSTRAR LOADING
  if (carregando) {
    return (
      <div className="carrinho-page">
        <div className="vazio">
          <p>🔄 Carregando seu carrinho...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="carrinho-page">
      {/* Ícone de Voltar */}
      <div className="back-icon" onClick={() => navigate("/dashboard")}>
        <FontAwesomeIcon icon={faArrowLeft} />
      </div>
      
      <h1 className="titulo-carrinho">
        Meu Carrinho {carrinho.length > 0 && `(${carrinho.length} série(s))`}
      </h1>

      {carrinho.length === 0 ? (
        <div className="vazio">
          <p>📭 Nenhum exercício no carrinho</p>
          <button 
            className="btn-voltar"
            onClick={() => navigate("/treinos")}
          >
            <FontAwesomeIcon icon={faArrowLeft} /> Voltar para Treinos
          </button>
        </div>
      ) : (
        <>
          <div className="carrinho-grid">
            {carrinho.map((serie, serieIndex) => (
              <div key={serieIndex} className="serie-card">
                <div className="serie-header">
                  <h2>{serie.nomeSerie}</h2>
                  <button 
                    className="btn-remover-serie"
                    onClick={() => removerSerie(serieIndex)}
                    title="Remover série"
                  >
                    ✕
                  </button>
                </div>

                <div className="serie-descricao">
                  <div className="exercicios-lista">
                    {serie.exercicios.map((exercicio, exercicioIndex) => (
                      <div key={exercicio.id} className="exercicio-item">
                        <div className="exercicio-info">
                          <strong>{exercicio.nome}</strong>
                          <span>{exercicio.series} × {exercicio.repeticoes} reps</span>
                        </div>
                        <button 
                          className="btn-remover-exercicio"
                          onClick={() => removerExercicio(serieIndex, exercicioIndex)}
                          title="Remover exercício"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>

                  <p className="serie-texto">
                    💪 Esta série foi planejada para um treinamento específico, 
                    trabalhando grupos musculares de forma equilibrada e intensa.
                  </p>
                </div>

                <div className="serie-botoes">
                  <button
                    className="btn ver"
                    onClick={() =>
                      navigate("/TreinoChecking", {
                        state: {
                          serie: serie.exercicios,
                          nomeSerie: serie.nomeSerie,
                        },
                      })
                    }
                  >
                    Ver Série
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="carrinho-actions">
            <button 
              className="btn-limpar" 
              onClick={limparCarrinho}
              title="Remover todos os exercícios"
            >
              🗑️ Limpar Tudo
            </button>
            
            <button 
              className="btn-salvar-backend" 
              onClick={salvarTreinoBackend}
              disabled={!usuarioLogado}
              title="Salvar treino no histórico"
            >
              💾 Salvar Treino
            </button>

            <button 
              className="finalizar-btn" 
              onClick={concluirDia}
              title="Finalizar treino do dia e atualizar ofensiva"
            >
              ✅ Finalizar Treino
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default CarrinhoPage;