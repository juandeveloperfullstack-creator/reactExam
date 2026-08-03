import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Inicio from './pages/Inicio';
import Juegos from './pages/Juegos';
import Tienda from './pages/Tienda';
import Contacto from './pages/Contacto';


export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}> {/* Ruta padre */}
      {/* Rutas hijas que se renderizan en el outlet */}
        <Route index element={<Inicio />} />
        <Route path="/juegos" element={<Juegos />} />
        <Route path="/tienda" element={<Tienda />} />
        <Route path="/contacto" element={<Contacto />} />
      </Route>
    </Routes>
  );
}
