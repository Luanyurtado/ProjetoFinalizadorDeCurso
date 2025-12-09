export interface UsuarioCadastro {
  nome: string;
  username?: string;
  genero?: string;
  telefone?: string;
  email: string;
  senha?: string;
  imagem?: string;
  role?: 'ADMIN' | 'USER'; // adicionado para definir se é administrador ou usuário comum
}

export interface Usuario {
  id?: number;
  nome: string;
  username?: string;
  genero?: string;
  telefone?: string;
  email: string;
  imagem?: string;
  role?: 'ADMIN' | 'USER'; // também opcional aqui
}

export interface LoginRequest {
  email: string;
  senha: string;
}

// Corrigido: adiciona o campo 'tipo' para saber se o usuário é ADM ou USER
export interface LoginResponse {
  id: number;
  nome: string;
  username?: string;
  genero?: string;
  telefone?: string;
  email: string;
  imagem?: string;
  role: 'ADMIN' | 'USER';
}
