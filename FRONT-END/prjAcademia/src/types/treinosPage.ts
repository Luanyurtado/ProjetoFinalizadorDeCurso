// Tipagens para categorias, séries e exercícios
export interface Exercicio {
  id: number;
  nome: string;
  tipo: "livre" | "maquina" | "halteres" | "barra";
  imagem?: string;
  series: number;
  repeticoes: number;
  descricao?: string;
  objetivo?: string;
  mapaPosicao?: { x: number; y: number };
}

export interface Serie {
  id: string;
  nome: string;
  exercicios: Exercicio[];
}

export interface Categoria {
  id: string;
  nome: string;
  imagem?: string;
  series: Serie[];
}
