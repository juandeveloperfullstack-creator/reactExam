import black from '../assets/black.jpg';
import minecraft from '../assets/minecraft.jpg';
import gta from '../assets/gta.jpg'; // importar imagenes


const Juegos = () => {
    return (
        <div>
            <h3>Variedad de juegos</h3>
            <p>Juegos como aventura, accion, rosolver misterios etc</p>
            <br />
            {/* contenedor principal de imagenes */}
            <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>

        {/* CONTENEDOR E IMAGEN 1 */}
        <div style={{ border: '2px solid #fff', borderRadius: '10px', overflow: 'hidden' }}>
        <img 
            src={black} 
            alt="black ops 2" 
            style={{ width: '200px', height: '150px', objectFit: 'cover', display: 'block' }} 
        />
        </div>

        {/* CONTENEDOR E IMAGEN 2 */}
        <div style={{ border: '2px solid #fff', borderRadius: '10px', overflow: 'hidden' }}>
        <img 
            src={minecraft} 
            alt="minecraft" 
            style={{ width: '200px', height: '150px', objectFit: 'cover', display: 'block' }} 
        />
        </div>

        {/* CONTENEDOR E IMAGEN 3 */}
        <div style={{ border: '2px solid #fff', borderRadius: '10px', overflow: 'hidden' }}>
        <img 
            src={gta} 
            alt="GTA V" 
            style={{ width: '200px', height: '150px', objectFit: 'cover', display: 'block' }} 
        />
        </div>

    </div>
            
        </div>
    )
}

export default Juegos
