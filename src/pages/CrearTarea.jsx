
import React from 'react';
import { useForm } from 'react-hook-form';

const CrearTarea = () => {
  // Inicializar useForm
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  // Función para manejar el envío del formulario
  const onSubmit = (data) => {
    console.log('Datos del formulario:', data);
    
    // Aquí puedes agregar la lógica para guardar la tarea
    // Por ejemplo, enviarla a una API o guardarla en el estado global
    
    // Resetear el formulario después del envío
    reset();
    
    // Mostrar mensaje de éxito (opcional)
    alert('Tarea creada exitosamente!');
  };

  return (
    <div>
      <h1>Crear nueva Tarea</h1>
      <p>Aquí irá el formulario para crear la tarea.</p>
      
      {/* Formulario para crear tarea */}
      <div className="max-w-md mx-auto mt-8 p-6 bg-white rounded-lg shadow-md">
        <div className="space-y-4">
          <div>
            <label htmlFor="titulo" className="block text-sm font-medium text-gray-700 mb-2">
              Título de la Tarea
            </label>
            
            <input
              id="titulo"
              type="text"
              placeholder="Ingresa el título de la tarea..."
              className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                errors.titulo ? 'border-red-500' : 'border-gray-300'
              }`}
              {...register("titulo", { 
                required: "Este campo es obligatorio",
                minLength: {
                  value: 3,
                  message: "El título debe tener al menos 3 caracteres"
                },
                maxLength: {
                  value: 100,
                  message: "El título no puede exceder 100 caracteres"
                }
              })}
            />
            
            {errors.titulo && (
              <span className="text-red-500 text-sm mt-1 block">
                {errors.titulo.message}
              </span>
            )}
          </div>

          <button
            onClick={handleSubmit(onSubmit)}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-200"
          >
            Crear Tarea
          </button>
        </div>
        
        <div className="mt-6">
          <a 
            href="/tareas" 
            className="text-blue-600 hover:text-blue-800 underline"
          >
            ← Volver a Tareas
          </a>
        </div>
      </div>
    </div>
  );
};

export default CrearTarea;