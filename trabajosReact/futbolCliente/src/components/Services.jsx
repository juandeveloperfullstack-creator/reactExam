import { useState, useEffect } from 'react';
import api from '../api';

export default function Services() {
    const [services, setServices] = useState([]);
    const [soldiers, setSoldiers] = useState([]);
    const [name, setName] = useState('');
    const [fecha, setFecha] = useState('');
    const [soldierId, setSoldierId] = useState('');
    const [editId, setEditId] = useState(null);
    const [cargando, setCargando] = useState(false);

    const cargar = async () => {
        const [servicesResponse, soldiersResponse] = await Promise.all([
            api.get('/services'),
            api.get('/soldiers'),
        ]);
        setServices(servicesResponse.data);
        setSoldiers(soldiersResponse.data);
    };

    useEffect(() => { cargar(); }, []);

    const limpiar = () => {
        setName('');
        setFecha('');
        setSoldierId('');
        setEditId(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setCargando(true);
        const datos = { name, fecha, soldier_id: soldierId };

        try {
            if (editId) {
                await api.put(`/services/${editId}`, datos);
            } else {
                await api.post('/services', datos);
            }

            limpiar();
            await cargar();
        } catch (error) {
            console.error('Error al guardar el servicio:', error.response?.data || error);
            alert(error.response?.data?.message || 'Error al guardar el servicio.');
        } finally {
            setCargando(false);
        }
    };

    const obtenerNombreSoldier = (id) => {
        const soldier = soldiers.find((item) => String(item.id) === String(id));
        return soldier ? soldier.name : `ID: ${id}`;
    };

    return (
        <div>
            <h2>{editId ? 'Editar Servicio' : 'Nuevo Servicio'}</h2>

            <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
                <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} required />
                <select value={soldierId} onChange={(e) => setSoldierId(e.target.value)} required>
                    <option value="">-- Seleccione un soldier --</option>
                    {soldiers.map((soldier) => (
                        <option key={soldier.id} value={soldier.id}>
                            {soldier.name}
                        </option>
                    ))}
                </select>
                <button type="submit" disabled={cargando}>
                    {cargando ? 'Guardando...' : editId ? 'Actualizar' : 'Guardar'}
                </button>
                {editId && <button type="button" onClick={limpiar}>Cancelar</button>}
            </form>

            <hr />

            <h3>Lista de Servicios</h3>
            <table>
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Fecha</th>
                        <th>Soldier</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {services.map((se) => (
                        <tr key={se.id}>
                            <td>{se.name}</td>
                            <td>{se.fecha}</td>
                            <td>{obtenerNombreSoldier(se.soldier_id)}</td>
                            <td>
                                <button onClick={() => {
                                    setEditId(se.id);
                                    setName(se.name);
                                    setFecha(se.fecha);
                                    setSoldierId(se.soldier_id ?? '');
                                }}>
                                    Editar
                                </button>
                                <button onClick={async () => { await api.delete(`/services/${se.id}`); cargar(); }}>
                                    Eliminar
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}