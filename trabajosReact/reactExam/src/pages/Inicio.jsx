import mando from '../assets/mando.jpg'; // impoetamos la imagen 
import { useNavigate } from 'react-router-dom'; // imporrtamos el hook

const Inicio = () => {
    const navigate = useNavigate(); /* uso del hook useNavigate */
    return (
        <div>
            <h2>Todo sobre los videojuegos</h2>
            <p>A traves del tiempo los juegos han evolucionado de manera increble!</p>
            <br />
            <img src={mando} alt="mando" width="200px" />
            <br />
            <p>Conoce la gran variedad de juegos</p>
            <button onClick={() => navigate(`juegos`)}>Ve a Juegos</button> {/* funcion que me redirigue a la pagina juegos */}
        </div>
    )
}

export default Inicio
