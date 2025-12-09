// SerieDetalhe.tsx
// import React from "react";

interface Exercicio {
  id: number;
  nome: string;
  tipo: "maquina" | "livre";
  mapaPosicao?: { x: number; y: number };
}

interface Serie {
  id: number;
  nome: string;
  exercicios: Exercicio[];
}

const SerieDetalhe = ({ serie }: { serie: Serie }) => {
  return (
    <div className="serie-detalhe">
      <h2>{serie.nome}</h2>

      <div className="mapa-wrapper">
        <img src="/mapa-academia.png" alt="Mapa" className="mapa" />
        {serie.exercicios
          .filter((exe) => exe.mapaPosicao)
          .map((exe) => (
            <div
              key={exe.id}
              className="mapa-highlight"
              style={{ left: exe.mapaPosicao!.x, top: exe.mapaPosicao!.y }}
              title={exe.nome}
            />
          ))}
      </div>

      <ul className="exercicios-list">
        {serie.exercicios.map((exe) => (
          <li key={exe.id}>{exe.nome}</li>
        ))}
      </ul>
    </div>
  );
};

export default SerieDetalhe;
