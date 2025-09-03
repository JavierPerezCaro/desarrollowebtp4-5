import React from 'react';
import { Link } from 'react-router-dom';

const Tareas = () => {
  return (
    <div>
      <h1>Lista de Tareas</h1>
      <p>Aún no tienes tareas agregadas.</p>
      
      <Link to="/crear-tarea">
        <button>Crear una nueva tarea</button>
      </Link>   
    </div>
  );
};

export default Tareas;

      

