import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faEnvelope, faEye, faEyeSlash, faLock, faArrowLeft, faCrown } from '@fortawesome/free-solid-svg-icons';
import './signup.css'; // Novo CSS específico
import logo from '../assets/LogoSyberGym.png';

const SignupPage = () => {
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("USER");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("As senhas não coincidem!");
      return;
    }

    if (password.length < 6) {
      alert("A senha deve ter pelo menos 6 caracteres!");
      return;
    }

    try {
      const response = await fetch("http://localhost:8080/usuarios/cadastro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: name,
          email: email,
          senha: password,
          role: role,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        console.log("Usuário cadastrado:", data);
        alert("Cadastro realizado com sucesso!");
        navigate("/login");
      } else {
        const errorData = await response.json();
        console.log("Erro no cadastro:", errorData);
        alert(errorData.mensagem || "Erro ao cadastrar usuário!");
      }
    } catch (error) {
      console.error("Erro:", error);
      alert("Erro ao conectar com o servidor!");
    }
  };

  const togglePasswordVisibility = () => setShowPassword(!showPassword);

  return (
    <div className="signup-page-container">
      {/* Ícone de voltar (opcional) */}
      <div className="signup-page-back-icon" onClick={() => navigate('/')}>
        <FontAwesomeIcon icon={faArrowLeft} />
      </div>

      <div className="signup-page-box">
        <div className="signup-page-logo">
          <img src={logo} alt="Logo SyberGym" />
        </div>

        <h1 className="signup-page-title">
          Criar <span>Conta</span>
        </h1>

        <form className="signup-page-form" onSubmit={handleSubmit}>
          {/* Nome */}
          <div className="signup-page-input-group">
            <FontAwesomeIcon icon={faUser} className="signup-page-input-icon" />
            <input
              type="text"
              placeholder="Nome Completo"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="signup-page-input-field"
              required
            />
          </div>

          {/* Email */}
          <div className="signup-page-input-group">
            <FontAwesomeIcon icon={faEnvelope} className="signup-page-input-icon" />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="signup-page-input-field"
              required
            />
          </div>

          {/* Senha */}
          <div className="signup-page-input-group">
            <FontAwesomeIcon icon={faLock} className="signup-page-input-icon" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Senha (mínimo 6 caracteres)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="signup-page-input-field"
              minLength={6}
              required
            />
          </div>

          {/* Confirmar Senha */}
          <div className="signup-page-input-group">
            <FontAwesomeIcon icon={faLock} className="signup-page-input-icon" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Confirmar Senha"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="signup-page-input-field"
              required
            />
            <button
              type="button"
              className="signup-page-toggle-password"
              onClick={togglePasswordVisibility}
            >
              <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
            </button>
          </div>

          {/* Tipo de Usuário */}
          <div className="signup-page-input-group">
            <FontAwesomeIcon icon={faCrown} className="signup-page-input-icon" />
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="signup-page-input-field"
            >
              <option value="USER">👤 Usuário Comum</option>
              <option value="ADMIN">👑 Administrador</option>
            </select>
          </div>

          {/* Botão de Cadastro */}
          <button type="submit" className="signup-page-submit-btn">
            CRIAR CONTA
          </button>
        </form>

        <div className="signup-page-link-login">
          <p>
            Já tem uma conta?{" "}
            <Link to="/login" className="signup-page-login-link">
              Faça Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;