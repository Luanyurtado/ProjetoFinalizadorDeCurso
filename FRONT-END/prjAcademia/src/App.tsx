import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import WelcomePage from './components/WelcomePage';
import DashboardPage from './components/Dashboard/DashboardPage';
import ProfilePage from './components/ProfilePage';
import TreinosPage from './components/Dashboard/Treino/TreinosPage';
import CarrinhoPage from './components/Dashboard/CarrinhoPage'; 
import TreinoChecking from "./components/Dashboard/Treino/TreinoChecking"; 
import { CarrinhoProvider } from './context/CarrinhoContext';
import CadastroExercicios from './components/Admin/CadastroExercicios';
import Calendar from './components/Dashboard/Calendar'
import Mapa from './components/GymMap'
import './App.css';
import type { JSX } from 'react';

// --- Componente de Guarda de Rota para Administradores (Reintroduzido) ---
const RotaProtegidaADM = ({ children }: { children: JSX.Element }) => {
  // ATENÇÃO: A verificação no localStorage não é segura para produção!
  const tipo = localStorage.getItem("role"); 

  if (tipo !== "ADMIN") {
    // Redireciona o usuário não-ADMIN para a dashboard em vez de mostrar um erro.
    return <Navigate to="/dashboard" replace />;
    // Se preferir o erro estático: return <h2>Acesso negado: apenas administradores podem acessar.</h2>;
  }

  return children;
};

// --- Componente Principal da Aplicação ---
function App() {
  return (
    <Router>
      <CarrinhoProvider>
        <div className="App">
          <Routes>
            {/* Rotas Públicas/Comuns */}
            <Route path="/" element={<WelcomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />

            {/* Rotas de Usuário Comum (Não Protegidas por Login neste exemplo) */}
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/treinos" element={<TreinosPage />} />
            <Route path="/carrinho" element={<CarrinhoPage />} />
            <Route path="/TreinoChecking" element={<TreinoChecking />} />
            <Route path="/mapa" element={<Mapa />} />
            <Route path="/calendar" element={<Calendar />} />

            {/* Rota Protegida por Papel (ROLE) de Administrador */}
            <Route
              path="/cadastro-exercicios"
              element={
                <RotaProtegidaADM>
                  <CadastroExercicios />
                </RotaProtegidaADM>
              }
            />
          </Routes>
        </div>
      </CarrinhoProvider>
    </Router>
  );
}

export default App;