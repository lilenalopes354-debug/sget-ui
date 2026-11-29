import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ListaEscalas from './pages/ListaEscalas';
import NovaEscala from './pages/NovaEscala';
import EditarEscala from './pages/EditarEscala';
import Dashboard from './pages/Dashboard';
import Equipes from './pages/Equipes';
import Usuarios from './pages/Usuarios';
import Navbar from './components/Navbar';
import './App.css';

function AppRoutes() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/escalas" element={<ListaEscalas />} />
        <Route path="/equipes" element={<Equipes />} />
        <Route path="/nova" element={<NovaEscala />} />
        <Route path="/editar/:id" element={<EditarEscala />} />
        <Route path="/usuarios" element={<Usuarios />} />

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
