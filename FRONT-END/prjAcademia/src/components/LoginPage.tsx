import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faEye, faEyeSlash, faArrowLeft, faLock } from '@fortawesome/free-solid-svg-icons';
import './login.css'; // Importando o CSS específico
import logo from '../assets/LogoSyberGym.png';
import { loginUsuario } from '../services/api';
import type { LoginRequest } from '../types/usuario';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const navigate = useNavigate();

  const togglePasswordVisibility = () => setShowPassword(!showPassword);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const dados: LoginRequest = {
      email,
      senha: password,
    };

    console.log('Enviando login:', dados);

    try {
      const response = await loginUsuario(dados);
      console.log('Usuário logado:', response);

      localStorage.setItem('usuarioEmail', dados.email);
      localStorage.setItem('role', response.role);

      alert('Login realizado com sucesso!');

      if (response.role === 'ADMIN') {
        navigate('/cadastro-exercicios');
      } else {
        navigate('/dashboard');
      }
    } catch (error: any) {
      console.error('Erro no login:', error);
      const mensagem = error.response?.data?.mensagem || 'Email ou senha inválidos!';
      alert(mensagem);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 50);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`login-page-container ${loaded ? 'fade-in' : ''}`}>
      <div className="login-page-back-icon" onClick={() => navigate('/')}>
        <FontAwesomeIcon icon={faArrowLeft} />
      </div>

      <div className="login-page-box">
        <div className="login-page-logo">
          <img src={logo} alt="Logo SyberGym" />
        </div>

        <h1 className="login-page-title">
          Bem-vindo ao <span>SyberGym</span>
        </h1>

        <form className="login-page-form" onSubmit={handleSubmit}>
          <div className="login-page-input-group">
            <FontAwesomeIcon icon={faUser} className="login-page-input-icon" />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="login-page-input-field"
              required
            />
          </div>

          <div className="login-page-input-group">
            <FontAwesomeIcon icon={faLock} className="login-page-input-icon" />
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="login-page-input-field"
              required
            />
            <button
              type="button"
              className="login-page-toggle-password"
              onClick={togglePasswordVisibility}
            >
              <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
            </button>
          </div>

          <button type="submit" className="login-page-submit-btn">
            ENTRAR
          </button>
        </form>

        <div className="login-page-link-cadastro">
          <p>
            Ainda não tem cadastro?{' '}
            <Link to="/signup" className="login-page-signup-link">
              Cadastrar-se
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;