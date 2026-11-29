import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { useAuth } from './contexts/useAuth';
import ListaEscalas from './pages/ListaEscalas';
import NovaEscala from './pages/NovaEscala';
import EditarEscala from './pages/EditarEscala';
import Login from './pages/Login';
import RecuperarSenha from './pages/RecuperarSenha';
import RedefinirSenha from './pages/RedefinirSenha';
import Dashboard from './pages/Dashboard';
import Usuarios from './pages/Usuarios';
import Navbar from './components/Navbar';
import './App.css';

function ProtectedRoute({ children, adminOnly = false }) {
  const { user, loading, error } = useAuth();

  if (loading) return <main className="page"><p>Carregando sessão...</p></main>;
  if (error) return <main className="page"><p className="notice error">{error}</p></main>;
  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && user.perfil !== 'ADMIN') return <Navigate to="/" replace />;

  return children;
}

function AppRoutes() {
  const { user } = useAuth();

  return (
    <>
      {user && <Navbar />}
      <Routes>
        <Route path="/login" element={user ? <Navigate to="/" replace /> : <Login />} />
        <Route path="/recuperar-senha" element={<RecuperarSenha />} />
        <Route path="/redefinir-senha" element={<RedefinirSenha />} />
        <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/escalas" element={<ProtectedRoute><ListaEscalas /></ProtectedRoute>} />
        <Route path="/nova" element={<ProtectedRoute><NovaEscala /></ProtectedRoute>} />
        <Route path="/editar/:id" element={<ProtectedRoute><EditarEscala /></ProtectedRoute>} />
        <Route path="/usuarios" element={<ProtectedRoute adminOnly><Usuarios /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;