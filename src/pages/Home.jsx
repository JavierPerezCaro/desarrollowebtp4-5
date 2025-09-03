import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      <h1>Bienvenido</h1>
      <p>Aquí podrás gestionar todas tus tareas de manera sencilla.</p>
      <Link to="/tareas">Ver mi lista de tareas</Link>
    </div>
  );
};

export default Home;