import { useNavigate } from "react-router-dom"

const Contacto = () => {

    const navigate = useNavigate();

    return (
        <div>
            <p><strong>Numero:</strong>3146233932</p>
            <p><strong>Correo:</strong>tiendaGamer@gmail.com</p>
            <br />
            <button onClick={() => navigate(-1)}>← Volver a tienda</button>  {/* me regresa a la ruta anterior */}
        </div>
    )
}

export default Contacto;
