import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ListaEscalas from './pages/ListaEscalas';
import NovaEscala from './pages/NovaEscala';
import EditarEscala from './pages/EditarEscala';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ListaEscalas />} />
        <Route path="/nova" element={<NovaEscala />} />
        
        {/* É esta linha abaixo que diz ao React como abrir a página de edição */}
        <Route path="/editar/:id" element={<EditarEscala />} /> 
      </Routes>
    </BrowserRouter>
  );
}

export default App;