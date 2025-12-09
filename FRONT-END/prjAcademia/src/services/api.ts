import axios from "axios";
import type { UsuarioCadastro, Usuario, LoginRequest, LoginResponse } from "../types/usuario";
import type { Exercicio, Carrinho } from "../types/exercicio";

const apiUsuarios = axios.create({
  baseURL: "http://localhost:8080/usuarios",
});

const apiOfensiva = axios.create({
  baseURL: "http://localhost:8080/ofensiva",
});

const apiTreino = axios.create({
  baseURL: "http://localhost:8080/treinoRealizado",
});

const apiExercicios = axios.create({
  baseURL: "http://localhost:8080/exercicios",
});

const apiCarrinho = axios.create({
  baseURL: "http://localhost:8080/carrinho",
});

// ------------------------ USUÁRIOS ------------------------
export async function cadastrarUsuario(dados: UsuarioCadastro): Promise<Usuario> {
  const response = await apiUsuarios.post<Usuario>("/cadastro", dados);
  return response.data;
}

export async function loginUsuario(dados: LoginRequest): Promise<LoginResponse> {
  const response = await apiUsuarios.post<LoginResponse>("/login", dados);
  return response.data;
}

export async function buscarPerfil(email: string): Promise<Usuario> {
  const response = await apiUsuarios.get<Usuario>(`/perfil/${email}`);
  return response.data;
}

export async function atualizarPerfil(email: string, dados: UsuarioCadastro): Promise<Usuario> {
  const response = await apiUsuarios.put<Usuario>(`/perfil/${email}`, dados);
  return response.data;
}

// ------------------------ EXERCICIOS ------------------------

// Lista todos os exercícios
export async function listarExercicios(): Promise<Exercicio[]> {
  try {
    const response = await apiExercicios.get<Exercicio[]>("/");
    return response.data;
  } catch (error: any) {
    console.error("Erro ao listar exercícios:", error);
    throw error;
  }
}

// Função para adicionar exercício (ADMIN)
export async function adicionarExercicio(dados: Exercicio, adminEmail: string): Promise<Exercicio> {
  const response = await apiExercicios.post<Exercicio>(
    "/cadastrar",
    dados,
    {
      headers: { email: adminEmail }
    }
  );
  return response.data;
}


// Função para buscar exercício por ID
export async function buscarPorId(id: number): Promise<Exercicio> {
  try {
    const response = await apiExercicios.get<Exercicio>(`/${id}`);
    return response.data;
  } catch (error: any) {
    console.error(`Erro ao buscar exercício de id ${id}:`, error);
    throw error;
  }
}

// ------------------------ CARRINHO ------------------------
export async function listarCarrinho(usuarioId: number): Promise<Carrinho[]> {
  const response = await apiCarrinho.get<Carrinho[]>(`/${usuarioId}`);
  return response.data;
}

export async function adicionarCarrinho(usuarioId: number, exercicioId: number): Promise<Carrinho> {
  const response = await apiCarrinho.post<Carrinho>("/adicionar", { usuarioId, exercicioId });
  return response.data;
}

export async function removerCarrinho(usuarioId: number, exercicioId: number): Promise<void> {
  await apiCarrinho.delete(`/remover/${usuarioId}/${exercicioId}`);
}

export async function limparCarrinho(usuarioId: number): Promise<void> {
  await apiCarrinho.delete(`/limpar/${usuarioId}`);
}

// ------------------------ OFENSIVA ------------------------
export async function registrarOfensiva(usuarioId: number): Promise<any> {
  const response = await apiOfensiva.post<any>(`/registrar/${usuarioId}`);
  return response.data;
}

export async function buscarStreak(usuarioId: number): Promise<number> {
  const response = await apiOfensiva.get<any>(`/streak/${usuarioId}`);
  const data = response.data;
  if (typeof data === "number") return data;
  if (typeof data === "object" && data !== null && "streak" in data) return Number(data.streak);
  return 0;
}

export async function buscarHistoricoOfensivas(usuarioId: number): Promise<any[]> {
  const response = await apiOfensiva.get<any[]>(`/historico/${usuarioId}`);
  return response.data;
}

// ------------------------ TREINOS REALIZADOS ------------------------
export async function registrarTreino(usuarioId: number, exercicios: string[], dataTreino?: string): Promise<any> {
  const payload = { usuarioId, dataTreino: dataTreino ?? new Date().toISOString(), exercicios };
  const response = await apiTreino.post("", payload);
  return response.data;
}

export async function buscarHistoricoTreinos(usuarioId: number): Promise<any[]> {
  const response = await apiTreino.get<any[]>(`${usuarioId}`);
  return response.data;
}

export default {
  cadastrarUsuario,
  loginUsuario,
  buscarPerfil,
  atualizarPerfil,
  listarExercicios,
  listarCarrinho,
  adicionarCarrinho,
  removerCarrinho,
  limparCarrinho,
  registrarOfensiva,
  buscarStreak,
  buscarHistoricoOfensivas,
  registrarTreino,
  buscarHistoricoTreinos,
  adicionarExercicio,
};
