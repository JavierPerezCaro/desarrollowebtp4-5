import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Tareas from './pages/Tareas';
import CrearTarea from './pages/CrearTarea';
import TareaDetallePage from './pages/TareaDetallePage'; // NUEVO IMPORT
import Navbar from './Components/Navbar';

function App() {
  return (
    
      <div className="container mx-auto mt-8">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tareas" element={<Tareas />} />
          <Route path="/crear-tarea" element={<CrearTarea />} />
          {/* NUEVA RUTA DINÁMICA PARA VER DETALLE DE TAREA */}
          <Route path="/tarea/:id" element={<TareaDetallePage />} />
        </Routes>
      </div>
    
  );
}

export default App;
