import { useState, useEffect } from 'react';
import api from '../api';

export default function Cuarteles() {
    const [cuarteles, setCuarteles] = useState([]);
    const [soldiers, setSoldiers] = useState([]);
    const [name, setName] = useState('');
    const [location, setLocation] = useState('');
    const [soldierId, setSoldierId] = useState('');
    const [editId, setEditId] = useState(null);
    const [cargando, setCargando] = useState(false);

    const cargarDatos = async () => {
        const [cuartelesResponse, soldiersResponse] = await Promise.all([
            api.get('/cuarteles'),
            api.get('/soldiers'),
        ]);
        setCuarteles(cuartelesResponse.data);
        setSoldiers(soldiersResponse.data);
    };

    useEffect(() => {
        cargarDatos();
    }, []);

    const limpiarFormulario = () => {
        setName('');
        setLocation('');
        setSoldierId('');
        setEditId(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setCargando(true);
        const datos = { name, location, soldier_id: soldierId };

        try {
            if (editId) {
                await api.put(`/cuarteles/${editId}`, datos);
            } else {
                await api.post('/cuarteles', datos);
            }

            limpiarFormulario();
            await cargarDatos();
        } catch (error) {
            console.error('Error al guardar el cuartel:', error.response?.data || error);
            alert(error.response?.data?.message || 'Error al guardar el cuartel.');
        } finally {
            setCargando(false);
        }
    };

    const obtenerNombreSoldier = (id) => {
        const soldier = soldiers.find((item) => String(item.id) === String(id));
        return soldier ? soldier.name : `ID: ${id}`;
    };

    const handleEditar = (cuartel) => {
        setEditId(cuartel.id);
        setName(cuartel.name);
        setLocation(cuartel.location);
        setSoldierId(cuartel.soldier_id ?? '');
    };

    const handleEliminar = async (id) => {
        await api.delete(`/cuarteles/${id}`);
        cargarDatos();
    };

    return (
        <div>
            <h2>{editId ? 'Editar Cuartel' : 'Nuevo Cuartel'}</h2>

            <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
                <input
                    type="text"
                    placeholder="Location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    required
                />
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
                {editId && <button type="button" onClick={limpiarFormulario}>Cancelar</button>}
            </form>

            <hr />

            <h3>Lista de Cuarteles</h3>
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Location</th>
                        <th>Soldier</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {cuarteles.map((cuartel) => (
                        <tr key={cuartel.id}>
                            <td>{cuartel.name}</td>
                            <td>{cuartel.location}</td>
                            <td>{obtenerNombreSoldier(cuartel.soldier_id)}</td>
                            <td>
                                <button onClick={() => handleEditar(cuartel)}>Editar</button>
                                <button onClick={() => handleEliminar(cuartel.id)}>Eliminar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
