// src/types/Carrinho.ts

// import { Exercicio } from "./Exercicio";

export interface ItemCarrinho {
  id?: number;
  nome: string;
  preco: number;
  quantidade: number;
}

export interface Carrinho {
  id?: number;
  usuarioId?: number;
  itens: ItemCarrinho[];
  total?: number;
  criadoEm?: string;
}
