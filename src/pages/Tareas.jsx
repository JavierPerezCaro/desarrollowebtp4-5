import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Tareas = () => {
 
  const [tareas, setTareas] = useState([]);
  const [loading, setLoading] = useState(true);

  
  useEffect(() => {
  
    setTimeout(() => {
      
      const tareasSimuladas = [
        {
          id: 1,
          titulo: "Completar proyecto de React",
          descripcion: "Terminar todas las funcionalidades del proyecto",
          completada: false,
          fechaCreacion: "2024-03-01"
        },
        {
          id: 2,
          titulo: "Estudiar useEffect",
          descripcion: "Repasar conceptos de efectos secundarios en React",
          completada: true,
          fechaCreacion: "2024-03-02"
        },
        {
          id: 3,
          titulo: "Hacer ejercicio",
          descripcion: "Ir al gimnasio por 1 hora",
          completada: false,
          fechaCreacion: "2024-03-03"
        },
        {
          id: 4,
          titulo: "Leer documentación",
          descripcion: "Revisar la documentación de React Router",
          completada: false,
          fechaCreacion: "2024-03-04"
        },
        {
          id: 5,
          titulo: "Preparar presentación",
          descripcion: "Crear slides para la presentación del proyecto",
          completada: true,
          fechaCreacion: "2024-03-05"
        }
      ];

      
      setTareas(tareasSimuladas);
      setLoading(false);
    }, 1000); 
  }, []); 

  return (
    <div>
      <h1>Lista de Tareas</h1>
      
      {loading ? (
        <p>Cargando tareas...</p>
      ) : tareas.length === 0 ? (
        <p>Aún no tienes tareas agregadas.</p>
      ) : (
        <div>
          <p>Tienes {tareas.length} tareas:</p>
          <ul>
            {tareas.map((tarea) => (
              <li key={tarea.id}>
                <h3>{tarea.titulo}</h3>
                <p>{tarea.descripcion}</p>
                <p>Estado: {tarea.completada ? 'Completada' : 'Pendiente'}</p>
                <p>Fecha: {tarea.fechaCreacion}</p>
                {/* Link a la página de detalle usando el id de la tarea */}
                <Link to={`/tarea/${tarea.id}`}>Ver detalles</Link>
                <hr />
              </li>
            ))}
          </ul>
        </div>
      )}
      
      <Link to="/crear-tarea">
        <button>Crear una nueva tarea</button>
      </Link>
    </div>
  );
};

export default Tareas;

      

