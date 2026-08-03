import { NavLink } from 'react-router-dom';

export default function Navbar() {
    /* funcion que me permite cambiar de color los enlances dependiendo cual ruta este activa */
        const linkStyle = ({ isActive }) => ({
        color: isActive ? '#2e7d32' : '#2b77e1', /* si esta activo cambia a verde si no a azul claro */
        fontWeight: isActive ? 'bold' : 'normal',
        textDecoration: 'none',
        borderBottom: isActive ? '2px solid #2e7d32' : 'none',
        paddingBottom: '2px'
    });

return (
        <nav style={{ display: 'flex', gap: '20px', padding: '15px', background: '#efefef' }}>  {/* funciona como un contenedor de imagenes */}
            <NavLink to="/" style={linkStyle}>Inicio</NavLink>
            <NavLink to="/juegos" style={linkStyle}>juegos</NavLink>
            <NavLink to="/tienda" style={linkStyle}>tienda online</NavLink>
        </nav>
    );
}