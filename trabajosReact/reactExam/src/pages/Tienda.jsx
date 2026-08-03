import variedad from '../assets/videojuegos.jpg';
import { useNavigate } from 'react-router-dom';

const Tienda = () => {

    const navigate = useNavigate();

    const irContacto = () => { // funcion que me envia a contacto
        navigate("/contacto")
    }

    return (
        <div>
            <h3>Compra nuestra gran variedad de videojuegos</h3>
            <img src={variedad} alt="variedad de juegos" width="400px"/>
            <br />
            <button onClick={irContacto}>Contactanos</button>
        </div>
    )
}

export default Tienda

