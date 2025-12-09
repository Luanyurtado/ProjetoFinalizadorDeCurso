// types/exercicio.ts

export interface Exercicio {
  id?: number;
  nome: string;
  descricao?: string;
  tipo?: "maquina" | "livre" | "halteres" | "barra";
  duracao?: number;
  series?: number;
  repeticoes?: number;
  imagem?: string;
  serie: { id: number }; // OBRIGATÓRIO para o backend
}

export interface Carrinho {
  id?: number;
  usuarioId: number;
  exercicio: Exercicio;
  dataAdicionado?: string;
}

// Tipo para criar exercício (sem ID)
export type NovoExercicio = Omit<Exercicio, 'id'>;

// Tipo para o formulário de cadastro
export interface ExercicioFormData {
  nome: string;
  descricao: string;
  tipo: "maquina" | "livre" | "halteres" | "barra" | "";
  series: number;
  repeticoes: number;
  duracao: number;
  imagem: string;
  serieId: number; 
}