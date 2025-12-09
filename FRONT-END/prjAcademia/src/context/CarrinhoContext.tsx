// src/context/CarrinhoContext.tsx
import React, { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { Exercicio } from "../components/Dashboard/Treino/TreinosPage";

interface CarrinhoContextProps {
  carrinho: Exercicio[];
  adicionarAoCarrinho: (exercicio: Exercicio) => void;
  removerDoCarrinho: (id: number) => void;
  limparCarrinho: () => void;
}

const CarrinhoContext = createContext<CarrinhoContextProps | undefined>(undefined);

export const CarrinhoProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [carrinho, setCarrinho] = useState<Exercicio[]>([]);

  // 🔹 Carrega o carrinho salvo ao iniciar
  useEffect(() => {
    const salvo = localStorage.getItem("carrinho");
    if (salvo) setCarrinho(JSON.parse(salvo));
  }, []);

  // 🔹 Atualiza o localStorage sempre que o carrinho muda
  useEffect(() => {
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
  }, [carrinho]);

  // 🔹 Adiciona exercício (sem duplicar)
  const adicionarAoCarrinho = (exercicio: Exercicio) => {
    setCarrinho((prev) => {
      if (prev.find((e) => e.id === exercicio.id)) return prev;
      return [...prev, exercicio];
    });
  };

  // 🔹 Remove exercício
  const removerDoCarrinho = (id: number) => {
    setCarrinho((prev) => prev.filter((e) => e.id !== id));
  };

  // 🔹 Limpa carrinho (usado quando conclui o dia)
  const limparCarrinho = () => {
    setCarrinho([]);
    localStorage.setItem("carrinho", "[]");
  };

  return (
    <CarrinhoContext.Provider
      value={{ carrinho, adicionarAoCarrinho, removerDoCarrinho, limparCarrinho }}
    >
      {children}
    </CarrinhoContext.Provider>
  );
};

export const useCarrinho = () => {
  const context = useContext(CarrinhoContext);
  if (!context) throw new Error("useCarrinho deve ser usado dentro de CarrinhoProvider");
  return context;
};
