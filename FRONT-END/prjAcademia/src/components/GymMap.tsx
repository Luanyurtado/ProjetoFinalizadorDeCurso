import React, { useState } from "react";
import "./GymMap.css";
import mapaAcademia from "../../public/images/mapaAcademia.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";

interface Machine {
  id: string;
  name: string;
  categories: string[];
  description: string;
  image: string;
  position: { top: string; left: string };
}

const machines: Machine[] = [
  {
    id: "legextension1",
    name: "Cadeira Extensora",
    categories: ["Pernas", "Força"],
    description: "Exercício para quadríceps. Ajuste o peso e apoio das pernas.",
    image: "/images/CadeiraExtensora.png",
    position: { top: "57%", left: "49.2%" },
  },
  {
    id: "peckdeck1",
    name: "Peck Deck",
    categories: ["Peitoral", "Força"],
    description: "Exercício de peitoral. Ajuste a carga e mantenha postura correta.",
    image: "/images/PeckDeck.png",
    position: { top: "68%", left: "49.5%" },
  },
  {
    id: "treadmill1",
    name: "Esteira 1",
    categories: ["Cardio", "Resistência"],
    description: "Ideal para corrida ou caminhada. Ajuste a velocidade e inclinação.",
    image: "/images/Esteira.png",
    position: { top: "78%", left: "12%" },
  },
  {
    id: "treadmill2",
    name: "Esteira 2",
    categories: ["Cardio", "Resistência"],
    description: "Ideal para corrida ou caminhada. Ajuste a velocidade e inclinação.",
    image: "/images/treadmill.png",
    position: { top: "20%", left: "12%" },
  },
  {
    id: "machine1",
    name: "Peck Deck Lateral",
    categories: ["Peitoral", "Força"],
    description: "Exercício de peitoral. Ajuste a carga e mantenha a postura correta.",
    image: "/images/PeckDeck.png",
    position: { top: "56%", left: "90%" },
  },
  {
    id: "machine2",
    name: "Cadeira Abdutora",
    categories: ["Pernas", "Glúteos", "Força"],
    description: "Fortalece glúteos e adutores. Ajuste a carga e amplitude.",
    image: "/images/CadeiraAbdutora.png",
    position: { top: "68%", left: "49.5%" },
  },
  {
    id: "machine3",
    name: "Remo Indoor",
    categories: ["Costas", "Bíceps", "Cardio"],
    description: "Fortalece costas e bíceps. Ajuste a resistência e mantenha o ritmo.",
    image: "/images/RemoIndoor.png",
    position: { top: "42%", left: "24%" },
  },
  {
    id: "machine4",
    name: "Elíptico",
    categories: ["Cardio", "Pernas", "Resistência"],
    description: "Aparelho cardiovascular que trabalha pernas e braços simultaneamente.",
    image: "/images/Eliptico.png",
    position: { top: "62%", left: "24%" },
  },
  {
    id: "shoulderpressbench",
    name: "Banco de Desenvolvimento",
    categories: ["Ombros", "Peitoral", "Força"],
    description: "Exercício de ombros e peito. Use halteres ou barra com apoio.",
    image: "/images/BancodeDesenvolvimento.png",
    position: { top: "40%", left: "82.4%" },
  },
  {
    id: "flatbench1",
    name: "Banco Reto 1",
    categories: ["Peitoral", "Braços", "Força"],
    description: "Banco livre para exercícios variados com halteres.",
    image: "/images/BancoReto1.png",
    position: { top: "26%", left: "64%" },
  },
  {
    id: "benchpress1",
    name: "Supino com Barra",
    categories: ["Peitoral", "Tríceps", "Força"],
    description: "Banco de supino para desenvolvimento de peitoral com barra.",
    image: "/images/BancoReto.png",
    position: { top: "37%", left: "64%" },
  },
  {
    id: "legextension2",
    name: "Cadeira Extensora Lateral",
    categories: ["Pernas", "Força"],
    description: "Exercício para quadríceps. Ajuste o peso e apoio das pernas.",
    image: "/images/CadeiraExtensora.png",
    position: { top: "68%", left: "89%" },
  },
  {
    id: "dumbbells",
    name: "Rack de Halteres",
    categories: ["Força", "Peitoral", "Braços"],
    description: "Halteres de vários pesos para exercícios livres.",
    image: "/images/RackDeHalteres.png",
    position: { top: "47%", left: "80%" },
  },
];

const GymMap: React.FC = () => {
  const navigate = useNavigate();
  const [selectedMachine, setSelectedMachine] = useState<Machine | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const filteredMachines = machines.filter((m) =>
    m.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const highlightedIds = filteredMachines.map((m) => m.id);

  const handleSelectMachine = (machine: Machine) => {
    setSelectedMachine(machine);
    setSearchTerm(machine.name);
    setShowSuggestions(false);
  };

  return (
    <div className="gym-map-page">
      {/* HEADER COM SETA DE VOLTAR */}
      <header className="gym-map-header">
        <div className="gym-map-back-icon" onClick={() => navigate("/dashboard")}>
          <FontAwesomeIcon icon={faArrowLeft} />
        </div>
        <h1>Mapa da Academia</h1>
        <div style={{ width: "45px" }}></div> {/* Espaço para alinhamento */}
      </header>

      {/* 🔍 Campo de busca com sugestões */}
      <div className="gym-map-search-bar">
        <input
          type="text"
          placeholder="Buscar equipamento..."
          value={searchTerm}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        {showSuggestions && searchTerm && (
          <ul className="gym-map-suggestions-list">
            {filteredMachines.length > 0 ? (
              filteredMachines.map((m) => (
                <li key={m.id} onClick={() => handleSelectMachine(m)}>
                  {m.name}
                </li>
              ))
            ) : (
              <li className="gym-map-no-results">Nenhum equipamento encontrado</li>
            )}
          </ul>
        )}
      </div>

      <div className="gym-map-container">
        <img src={mapaAcademia} alt="Mapa da academia" className="gym-map-image" />

        {machines.map((machine) => {
          const isSelected = selectedMachine?.id === machine.id;
          const isHighlighted = highlightedIds.includes(machine.id);

          return (
            <button
              key={machine.id}
              className={`gym-map-machine-point ${
                isSelected ? "gym-map-selected" : isHighlighted ? "gym-map-highlighted" : ""
              }`}
              style={{ top: machine.position.top, left: machine.position.left }}
              onClick={() => handleSelectMachine(machine)}
            />
          );
        })}

        {selectedMachine && (
          <div className="gym-map-machine-popup">
            <img
              src={selectedMachine.image}
              alt={selectedMachine.name}
              className="gym-map-popup-image"
            />
            <h2>{selectedMachine.name}</h2>
            <p className="gym-map-machine-categories">
              {selectedMachine.categories.map((cat, i) => (
                <span key={i}>
                  {cat}
                  {i < selectedMachine.categories.length - 1 ? ", " : ""}
                </span>
              ))}
            </p>
            <h4>Como Executar:</h4>
            <p>{selectedMachine.description}</p>
            <button className="gym-map-confirm-btn" onClick={() => setSelectedMachine(null)}>
              Entendi
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default GymMap;