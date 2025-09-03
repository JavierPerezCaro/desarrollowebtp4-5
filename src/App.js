import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Tareas from './pages/Tareas';
import CrearTarea from './pages/CrearTarea';
import Navbar from './Components/Navbar';

function App() {
  return (
    <div>
      <Navbar />
      <div className="container mx-auto mt-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tareas" element={<Tareas />} />
          <Route path="/crear-tarea" element={<CrearTarea />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
