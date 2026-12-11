import { useState } from 'react';
import Services from './components/Services';
import Soldiers from './components/Soldiers';
import Cuarteles from './components/Cuarteles';
export default function App() {
  const [vista, setVista] = useState('equipos');

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Gestión de soldados</h1>
      <nav style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <button onClick={() => setVista('soldiers')}>Soldiers</button>
        <button onClick={() => setVista('services')}>Service</button>
        <button onClick={() => setVista('cuarteles')}>Cuartel</button>
      </nav>

      {vista === 'soldiers' && <Soldiers />}
      {vista === 'services' && <Services />}
      {vista === 'cuarteles' && <Cuarteles />}
    </div>
  );
}