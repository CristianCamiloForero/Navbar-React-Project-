import Navbar from './nav.jsx';
import './App.css';

export default function App() {
  return (
    <div className="min-h-screen w-full bg-white">
      {/* Navbar fijo */}
      <Navbar />

      {/* Contenedor principal */}
      <div className="pt-24 flex justify-center">
        {/* Caja con bordeado, sombra y padding */}
        <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-2xl text-center border border-gray-200">
          <h1 className="text-4xl font-bold text-gray-900">
            Bienvenido a mi APP
          </h1>
          <h3 className="text-2xl font-semibold mt-6 text-gray-600">
            Aquí inicia tu contenido principal
          </h3>
        </div>
      </div>
    </div>
  );
}
