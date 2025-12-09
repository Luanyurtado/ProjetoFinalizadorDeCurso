import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faCamera } from "@fortawesome/free-solid-svg-icons";
import { buscarPerfil, atualizarPerfil } from "../services/api";
import type { Usuario, UsuarioCadastro } from "../types/usuario";
import "../components/profile.css";

const ProfilePage: React.FC = () => {
  const [user, setUser] = useState<Usuario>({
    nome: "",
    username: "",
    genero: "",
    telefone: "",
    email: "",
    imagem: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [erro, setErro] = useState<string | null>(null);

  const navigate = useNavigate();

  // Carregar dados do usuário ao entrar na página
  useEffect(() => {
    const carregarPerfil = async () => {
      const email = localStorage.getItem("usuarioEmail");
      if (!email) {
        setErro("Nenhum usuário logado encontrado.");
        return;
      }

      try {
        // PRIMEIRO: Tenta carregar a imagem do localStorage (mais rápido)
        const imagemSalva = localStorage.getItem(`userImage_${email}`);
        if (imagemSalva) {
          console.log("📸 Carregando imagem do localStorage");
          setAvatarPreview(imagemSalva);
        }

        // DEPOIS: Busca os dados completos do backend
        const res = await buscarPerfil(email);
        setUser(res);
        
        // Se não tinha imagem no localStorage OU o backend tem uma imagem, usa a do backend
        if (!imagemSalva || res.imagem) {
          setAvatarPreview(res.imagem || null);
        }

      } catch (err) {
        console.error("Erro ao carregar perfil:", err);
        setErro("Erro ao carregar perfil.");
      }
    };

    carregarPerfil();
  }, []);

  // Alterar campos do usuário
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  // Alterar avatar
  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      
      // Validações
      if (!file.type.startsWith('image/')) {
        alert("Por favor, selecione um arquivo de imagem!");
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        alert("A imagem deve ter no máximo 5MB!");
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        let base64 = reader.result as string;
        // Remove quebras de linha
        base64 = base64.replace(/\r?\n|\r/g, "");
        
        // SALVA NO LOCALSTORAGE IMEDIATAMENTE
        const email = localStorage.getItem("usuarioEmail");
        if (email) {
          localStorage.setItem(`userImage_${email}`, base64);
        }
        
        setAvatarPreview(base64);
        setUser({ ...user, imagem: base64 });
      };
      
      reader.onerror = (error) => {
        console.error("Erro na leitura do arquivo:", error);
        alert("Erro ao ler a imagem. Tente novamente.");
      };
      
      reader.readAsDataURL(file);
    }
  };

  // Salvar alterações no back-end
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user.nome || !user.username || !user.email) {
      alert("Por favor, preencha todos os campos obrigatórios.");
      return;
    }

    setIsLoading(true);
    
    // SALVA A IMAGEM ATUAL ANTES DE ENVIAR
    const imagemLocal = user.imagem;
    const email = localStorage.getItem("usuarioEmail");
    
    try {
      const dadosParaAtualizar: UsuarioCadastro = {
        nome: user.nome,
        username: user.username,
        genero: user.genero,
        telefone: user.telefone,
        email: user.email,
        imagem: user.imagem,
        senha: "", 
      };

      const res = await atualizarPerfil(user.email, dadosParaAtualizar);
      
      // SOLUÇÃO: Se o backend não retornou a imagem, usamos a que já tínhamos
      const usuarioAtualizado = {
        ...res,
        imagem: res.imagem || imagemLocal
      };

      setUser(usuarioAtualizado);
      
      // ATUALIZA O LOCALSTORAGE COM A IMAGEM
      if (email && usuarioAtualizado.imagem) {
        localStorage.setItem(`userImage_${email}`, usuarioAtualizado.imagem);
      }
      
      setAvatarPreview(usuarioAtualizado.imagem || null);
      
      alert("Perfil atualizado com sucesso!");
      
    } catch (err) {
      console.error("Erro ao atualizar perfil:", err);
      alert("Erro ao atualizar perfil.");
    } finally {
      setIsLoading(false);
    }
  };

  // Função para limpar imagem (opcional)
  const limparImagem = () => {
    const email = localStorage.getItem("usuarioEmail");
    if (email) {
      localStorage.removeItem(`userImage_${email}`);
    }
    setAvatarPreview(null);
    setUser({ ...user, imagem: "" });
  };

  if (erro) return <div className="profile-page-error">{erro}</div>;

  return (
    <div className={`profile-page-container ${isLoading ? 'profile-page-loading' : ''}`}>
      <div className="profile-page-overlay"></div>

      {/* Voltar */}
      <div className="profile-page-back-icon" onClick={() => navigate("/dashboard")}>
        <FontAwesomeIcon icon={faArrowLeft} />
      </div>

      <h1 className="profile-page-title">Editar Perfil</h1>

      {/* Avatar */}
      <div className="profile-page-avatar-container">
        {avatarPreview ? (
          <div style={{ position: 'relative' }}>
            <img src={avatarPreview} alt="Avatar" className="profile-page-avatar" />
            <button
              type="button"
              onClick={limparImagem}
              style={{
                position: 'absolute',
                top: '-5px',
                right: '-5px',
                background: '#ff4444',
                color: 'white',
                border: 'none',
                borderRadius: '50%',
                width: '20px',
                height: '20px',
                fontSize: '12px',
                cursor: 'pointer'
              }}
              title="Remover imagem"
            >
              ×
            </button>
          </div>
        ) : (
          <div className="profile-page-avatar profile-page-avatar-placeholder">
            <FontAwesomeIcon icon={faCamera} size="2x" />
          </div>
        )}
        <label className="profile-page-edit-avatar-btn">
          <FontAwesomeIcon icon={faCamera} />
          <input
            type="file"
            accept="image/*"
            onChange={handleAvatarChange}
            style={{ display: 'none' }}
          />
        </label>
      </div>

      {/* Formulário */}
      <form onSubmit={handleSubmit} className="profile-page-form">
        <div className="profile-page-form-group">
          <label>Nome:</label>
          <input
            type="text"
            name="nome"
            value={user.nome}
            onChange={handleChange}
            placeholder="Digite seu nome"
            required
            disabled={isLoading}
          />
        </div>

        <div className="profile-page-form-group">
          <label>Username:</label>
          <input
            type="text"
            name="username"
            value={user.username}
            onChange={handleChange}
            placeholder="Digite seu username"
            required
            disabled={isLoading}
          />
        </div>

        <div className="profile-page-form-group">
          <label>Gênero:</label>
          <select 
            name="genero" 
            value={user.genero} 
            onChange={handleChange}
            disabled={isLoading}
          >
            <option value="">Selecione</option>
            <option value="Male">Masculino</option>
            <option value="Female">Feminino</option>
            <option value="Other">Outro</option>
          </select>
        </div>

        <div className="profile-page-form-group">
          <label>Telefone:</label>
          <input
            type="tel"
            name="telefone"
            value={user.telefone}
            onChange={handleChange}
            placeholder="Digite seu telefone"
            disabled={isLoading}
          />
        </div>

        <div className="profile-page-form-group">
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={user.email}
            onChange={handleChange}
            placeholder="Digite seu email"
            required
            disabled={isLoading}
          />
        </div>

        <button 
          className="profile-page-button" 
          type="submit" 
          disabled={isLoading}
        >
          {isLoading ? "Salvando..." : "Salvar Alterações"}
        </button>
      </form>
    </div>
  );
};

export default ProfilePage;