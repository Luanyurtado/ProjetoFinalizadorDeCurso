// src/types/Ofensiva.ts

export interface Ofensiva {
  id?: number;
  usuarioId: number;
  streak: number; // quantos dias seguidos treinou
  ultimoDia: string; // data do último treino no formato DD/MM/YYYY
  ativaHoje: boolean;
}
