import { useState, useEffect } from 'react';
import api from '../api';

export default function Soldiers() {
    const [soldiers, setSoldiers] = useState([]);
    const [name, setName] = useState('');
    const [edad, setEdad] = useState('');
    const [foto, setFoto] = useState(null);
    const [preview, setPreview] = useState(null);
    const [editId, setEditId] = useState(null);
    const [cargando, setCargando] = useState(false);

    const cargarDatos = async () => {
        const response = await api.get('/soldiers');
        setSoldiers(response.data);
    };

    useEffect(() => {
        cargarDatos();
    }, []);

    const handleFotoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFoto(file);
            setPreview(URL.createObjectURL(file));
        }
    };

    const limpiarFormulario = () => {
        setName('');
        setEdad('');
        setFoto(null);
        setPreview(null);
        setEditId(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setCargando(true);

        const formData = new FormData();
        formData.append('name', name);
        formData.append('edad', edad);
        if (foto) {
            formData.append('foto', foto);
        }

        try {
            if (editId) {
                formData.append('_method', 'PUT');
                await api.post(`/soldiers/${editId}`, formData);
            } else {
                await api.post('/soldiers', formData);
            }

            limpiarFormulario();
            cargarDatos();
        } catch (error) {
            console.error('Error al guardar:', error.response?.data || error);
            alert('Error al guardar soldier. Revisa la consola o los datos.');
        } finally {
            setCargando(false);
        }
    };

    const handleEditar = (soldier) => {
        setEditId(soldier.id);
        setName(soldier.name);
        setEdad(soldier.edad);
        setFoto(null);
        setPreview(soldier.foto);
    };

    const handleEliminar = async (id) => {
        if (!confirm('¿Eliminar soldier?')) return;
        await api.delete(`/soldiers/${id}`);
        cargarDatos();
    };

    return (
        <div>
            <h2>{editId ? 'Editar Soldier' : 'Registrar Soldier'}</h2>

            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '8px', maxWidth: '400px' }}>
                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
                <input
                    type="number"
                    placeholder="Edad"
                    min="0"
                    value={edad}
                    onChange={(e) => setEdad(e.target.value)}
                    required
                />
                <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleFotoChange}
                    required={!editId}
                />

                {preview && (
                    <img src={preview} alt="Vista previa" style={{ width: '90px', borderRadius: '6px' }} />
                )}

                <button type="submit" disabled={cargando}>
                    {cargando ? 'Guardando...' : editId ? 'Actualizar' : 'Guardar'}
                </button>
                {editId && (
                    <button type="button" onClick={limpiarFormulario}>
                        Cancelar
                    </button>
                )}
            </form>

            <hr />

            <h3>Lista de Soldiers</h3>
            <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse', width: '100%' }}>
                <thead>
                    <tr>
                        <th>Foto</th>
                        <th>Name</th>
                        <th>Edad</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {soldiers.map((soldier) => (
                        <tr key={soldier.id}>
                            <td>
                                {soldier.foto && (
                                    <img src={soldier.foto} alt={soldier.name} width="60" height="60" style={{ objectFit: 'cover' }} />
                                )}
                            </td>
                            <td>{soldier.name}</td>
                            <td>{soldier.edad}</td>
                            <td>
                                <button onClick={() => handleEditar(soldier)}>Editar</button>
                                <button onClick={() => handleEliminar(soldier.id)}>Eliminar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}