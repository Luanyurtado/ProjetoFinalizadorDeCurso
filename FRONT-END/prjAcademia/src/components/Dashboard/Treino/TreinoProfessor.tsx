// import { useState, useEffect } from "react";
// import "./TreinoProfessor.css";

// interface Exercicio {
//   id: number;
//   nome: string;
//   tipo: string;
//   imagem: string;
//   series: number;
//   repeticoes: number;
//   descricao: string;
//   objetivo: string;
// }

// interface Serie {
//   nome: string;
//   aluno: string;
//   exercicios: { id: number; nome: string }[];
// }

// export default function TreinoProfessor() {
//   const [alunoNome, setAlunoNome] = useState("");
//   const [serieNome, setSerieNome] = useState("");
//   const [busca, setBusca] = useState("");
//   const [selecionados, setSelecionados] = useState<{ id: number; nome: string }[]>([]);
//   const [seriesSalvas, setSeriesSalvas] = useState<Serie[]>([]);

//   // 🔹 Puxa todos os exercícios de todas as categorias
//   const todosExercicios: Exercicio[] = categorias.flatMap((c) =>
//     c.series.flatMap((s) => s.exercicios)
//   );

//   useEffect(() => {
//     const armazenadas = localStorage.getItem("seriesProfessor");
//     if (armazenadas) setSeriesSalvas(JSON.parse(armazenadas));
//   }, []);

//   const exerciciosFiltrados = todosExercicios.filter((ex) =>
//     ex.nome.toLowerCase().includes(busca.toLowerCase())
//   );

//   const selecionarExercicio = (id: number, nome: string) => {
//     if (!selecionados.some((e) => e.id === id)) {
//       setSelecionados([...selecionados, { id, nome }]);
//     }
//   };

//   const removerExercicio = (id: number) => {
//     setSelecionados(selecionados.filter((e) => e.id !== id));
//   };

//   const criarSerie = () => {
//     if (!serieNome.trim() || !alunoNome.trim() || selecionados.length === 0) {
//       alert("⚠️ Preencha o nome da série, nome do aluno e selecione os exercícios!");
//       return;
//     }

//     const novaSerie: Serie = {
//       nome: serieNome,
//       aluno: alunoNome,
//       exercicios: selecionados,
//     };

//     const novasSeries = [...seriesSalvas, novaSerie];
//     setSeriesSalvas(novasSeries);
//     localStorage.setItem("seriesProfessor", JSON.stringify(novasSeries));

//     alert(`✅ Série criada para ${alunoNome}!`);
//     setSerieNome("");
//     setAlunoNome("");
//     setBusca("");
//     setSelecionados([]);
//   };

//   return (
//     <div className="treino-professor-container">
//       <div className="painel-esquerdo">
//         <h2>Painel do Professor</h2>

//         <div className="campo">
//           <label>Nome do aluno: *</label>
//           <input
//             type="text"
//             value={alunoNome}
//             onChange={(e) => setAlunoNome(e.target.value)}
//             placeholder="Ex: João Silva"
//           />
//         </div>

//         <div className="campo">
//           <label>Nome da série: *</label>
//           <input
//             type="text"
//             value={serieNome}
//             onChange={(e) => setSerieNome(e.target.value)}
//             placeholder="Ex: Série A - Força"
//           />
//         </div>

//         <div className="campo">
//           <label>Buscar exercício: *</label>
//           <input
//             type="text"
//             value={busca}
//             onChange={(e) => setBusca(e.target.value)}
//             placeholder="Ex: Supino, Agachamento..."
//           />
//         </div>

//         {busca && (
//           <div className="lista-exercicios">
//             {exerciciosFiltrados.length > 0 ? (
//               exerciciosFiltrados.map((ex) => (
//                 <div key={ex.id} className="exercicio-card">
//                   <div className="exercicio-info">
//                     <img src={ex.imagem} alt={ex.nome} />
//                     <div>
//                       <h4>{ex.nome}</h4>
//                       <p>
//                         {ex.series}x{ex.repeticoes} — {ex.tipo}
//                       </p>
//                     </div>
//                   </div>
//                   <button
//                     onClick={() => selecionarExercicio(ex.id, ex.nome)}
//                     className="btn-selecionar"
//                   >
//                     Selecionar
//                   </button>
//                 </div>
//               ))
//             ) : (
//               <p className="nenhum">Nenhum exercício encontrado.</p>
//             )}
//           </div>
//         )}
//       </div>

//       <div className="painel-direito">
//         <h3>🧺 Exercícios Selecionados ({selecionados.length})</h3>

//         {selecionados.length === 0 ? (
//           <p className="vazio">Nenhum exercício selecionado ainda.</p>
//         ) : (
//           <ul className="lista-selecionados">
//             {selecionados.map((ex) => (
//               <li key={ex.id}>
//                 <span>{ex.nome}</span>
//                 <button
//                   onClick={() => removerExercicio(ex.id)}
//                   className="btn-remover"
//                 >
//                   Remover
//                 </button>
//               </li>
//             ))}
//           </ul>
//         )}

//         <button onClick={criarSerie} className="btn-salvar">
//           💾 Salvar Série
//         </button>

//         {seriesSalvas.length > 0 && (
//           <div className="series-salvas">
//             <h4>Séries Salvas</h4>
//             {seriesSalvas.map((serie, i) => (
//               <div key={i} className="serie-card">
//                 <h5>
//                   {serie.nome} — <span>{serie.aluno}</span>
//                 </h5>
//                 <ul>
//                   {serie.exercicios.map((ex) => (
//                     <li key={ex.id}>{ex.nome}</li>
//                   ))}
//                 </ul>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }
