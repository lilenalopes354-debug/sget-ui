import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ListaEscalas from './pages/ListaEscalas';
import NovaEscala from './pages/NovaEscala';
import EditarEscala from './pages/EditarEscala';
import Navbar from './components/Navbar'; // Importação do novo componente
import './App.css';

function App() {
  return (
    <BrowserRouter>
      {/* A Navbar fica fora do <Routes> para aparecer em todas as páginas */}
      <Navbar /> 
      
      <Routes>
        <Route path="/" element={<ListaEscalas />} />
        <Route path="/nova" element={<NovaEscala />} />
        <Route path="/editar/:id" element={<EditarEscala />} /> 
      </Routes>
    </BrowserRouter>
  );
}

export default App;