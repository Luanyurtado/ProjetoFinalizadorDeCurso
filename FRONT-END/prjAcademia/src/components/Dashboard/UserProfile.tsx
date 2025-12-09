import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faSpinner } from "@fortawesome/free-solid-svg-icons";
import axios from "axios";
import "../Dashboard/user.css";

interface Usuario {
  nome: string;
  email: string;
}

const UserProfile: React.FC = () => {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [carregando, setCarregando] = useState<boolean>(true);

  useEffect(() => {
    const carregarPerfil = async () => {
      try {
        setCarregando(true);
        setErro(null);
        
        const email = localStorage.getItem("usuarioEmail");
        if (!email) {
          setErro("Nenhum usuário logado encontrado.");
          setCarregando(false);
          return;
        }

        const response = await axios.get<Usuario>(
          `http://localhost:8080/usuarios/perfil/${email}`
        );

        if (response?.data) {
          setUsuario(response.data);
        } else {
          setErro("Usuário não encontrado.");
        }
      } catch (err: any) {
        console.error("Erro ao carregar perfil:", err);
        const mensagemErro = err.response?.status === 404 
          ? "Usuário não encontrado." 
          : "Erro ao carregar perfil. Tente novamente.";
        setErro(mensagemErro);
      } finally {
        setCarregando(false);
      }
    };

    carregarPerfil();
  }, []);

  if (carregando) {
    return (
      <header className="user-profile-header">
        <div className="user-profile-info">
          <FontAwesomeIcon icon={faSpinner} className="user-profile-icon" />
          <div className="user-profile-details">
            <h2 className="user-profile-name">Carregando...</h2>
            <p className="user-profile-email">Buscando informações do usuário</p>
          </div>
        </div>
      </header>
    );
  }

  if (erro) {
    return (
      <header className="user-profile-header">
        <div className="user-profile-info">
          <FontAwesomeIcon icon={faUser} className="user-profile-icon" />
          <div className="user-profile-details">
            <h2 className="user-profile-name">Erro</h2>
            <p className="user-profile-email">{erro}</p>
          </div>
        </div>
      </header>
    );
  }

  if (!usuario) return null;

  return (
    <header className="user-profile-header">
      <div className="user-profile-info">
        <FontAwesomeIcon
          icon={faUser}
          className="user-profile-icon"
          onClick={() => navigate("/profile")}
        />
        <div className="user-profile-details">
          <h2
            className="user-profile-name"
            onClick={() => navigate("/profile")}
          >
            {usuario.nome}
          </h2>
          <p className="user-profile-email">{usuario.email}</p>
        </div>
      </div>
    </header>
  );
};

export default UserProfile;