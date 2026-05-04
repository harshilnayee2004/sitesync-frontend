import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api/axios';

const AddAttendance = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [workers, setWorkers] = useState([]);
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [supervisorNote, setSupervisorNote] = useState('');
    const [attendance, setAttendance] = useState({}); // { workerId: true/false }
    const [showAddWorker, setShowAddWorker] = useState(false);
    const [newWorker, setNewWorker] = useState({ name: '', role: 'Worker', wagePerDay: '', phone: '' });
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        API.get(`/sites/${id}/workers`).then(res => {
            setWorkers(res.data);
            const init = {};
            res.data.forEach(w => { init[w._id] = true; });
            setAttendance(init);
        });
    }, [id]);

    const handleAddWorker = async () => {
        if (!newWorker.name.trim()) return alert('Worker name required');
        try {
            const { data } = await API.post(`/sites/${id}/workers`, newWorker);
            setWorkers([...workers, data]);
            setAttendance({ ...attendance, [data._id]: true });
            setNewWorker({ name: '', role: 'Worker', wagePerDay: '', phone: '' });
            setShowAddWorker(false);
        } catch (err) {
            alert(err.response?.data?.message || 'Error adding worker');
        }
    };

    const handleDeleteWorker = async (workerId) => {
        if (!window.confirm('Remove this worker?')) return;
        await API.delete(`/sites/${id}/workers/${workerId}`);
        setWorkers(workers.filter(w => w._id !== workerId));
        const upd = { ...attendance };
        delete upd[workerId];
        setAttendance(upd);
    };

    const handleSubmit = async () => {
        if (workers.length === 0) return alert('Add at least one worker first');
        setSaving(true);
        try {
            const records = workers.map(w => ({ worker: w._id, present: !!attendance[w._id] }));
            await API.post(`/sites/${id}/attendance`, { date, supervisorNote, records });
            navigate(`/site/${id}`);
        } catch (err) {
            alert(err.response?.data?.message || 'Error saving attendance');
            setSaving(false);
        }
    };

    const presentCount = Object.values(attendance).filter(Boolean).length;

    return (
        <div className="ss-app-page">
            <div className="ss-app-card ss-stack">
                <div className="ss-row">
                    <button className="ss-btn-ghost" onClick={() => navigate(`/site/${id}`)}>← Back</button>
                    <h3 className="ss-title">👷 Log Attendance</h3>
                </div>

                <div className="ss-row">
                    <div className="ss-form-field">
                        <label className="ss-form-label">Date</label>
                        <input className="ss-form-control" type="date" value={date} onChange={e => setDate(e.target.value)} />
                    </div>
                    <div className="ss-badge">{presentCount}/{workers.length} Present</div>
                </div>

                <div className="ss-section-panel">
                    <div className="ss-row-between">
                        <span className="ss-section-title">Workers</span>
                        <button className="ss-btn ss-btn-primary" onClick={() => setShowAddWorker(!showAddWorker)}>+ Add Worker</button>
                    </div>

                    {showAddWorker && (
                        <div className="ss-inline-form">
                            <input className="ss-form-control" placeholder="Full Name *" value={newWorker.name} onChange={e => setNewWorker({ ...newWorker, name: e.target.value })} />
                            <div className="ss-grid-2">
                                <select className="ss-form-control" value={newWorker.role} onChange={e => setNewWorker({ ...newWorker, role: e.target.value })}>
                                    <option>Worker</option><option>Mason</option><option>Carpenter</option>
                                    <option>Electrician</option><option>Plumber</option><option>Supervisor</option>
                                </select>
                                <input className="ss-form-control" type="number" placeholder="Wage/Day (Rs)" value={newWorker.wagePerDay} onChange={e => setNewWorker({ ...newWorker, wagePerDay: e.target.value })} />
                            </div>
                            <input className="ss-form-control" placeholder="Phone (optional)" value={newWorker.phone} onChange={e => setNewWorker({ ...newWorker, phone: e.target.value })} />
                            <button className="ss-btn ss-btn-success" onClick={handleAddWorker}>Save Worker</button>
                        </div>
                    )}

                    {workers.length === 0 && (
                        <p className="ss-empty-state">No workers added yet. Add workers to mark attendance.</p>
                    )}

                    {workers.map(w => (
                        <div key={w._id} className="ss-list-row">
                            <div className="ss-list-row-main">
                                <span className="ss-list-row-title">{w.name}</span>
                                <span className="ss-list-row-meta">{w.role}{w.wagePerDay > 0 ? ` • Rs ${w.wagePerDay}/day` : ''}</span>
                            </div>
                            <div className="ss-actions">
                                <button
                                    className={`status-btn ${attendance[w._id] ? 'btn-success' : 'btn-danger'}`}
                                    onClick={() => setAttendance({ ...attendance, [w._id]: true })}
                                >✓ Present</button>
                                <button
                                    className={`status-btn ${!attendance[w._id] ? 'btn-success' : 'status-inactive'}`}
                                    onClick={() => setAttendance({ ...attendance, [w._id]: false })}
                                >✗ Absent</button>
                                <button className="ss-icon-btn" onClick={() => handleDeleteWorker(w._id)}>🗑</button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="ss-form-field">
                    <label className="ss-form-label">Supervisor Note (optional)</label>
                    <textarea className="ss-form-control ss-textarea" rows={3} placeholder="Any notes for today..." value={supervisorNote} onChange={e => setSupervisorNote(e.target.value)} />
                </div>

                <button className="ss-btn ss-btn-primary ss-btn-full" onClick={handleSubmit} disabled={saving}>
                    {saving ? 'Saving...' : `💾 Save Attendance (${presentCount} present)`}
                </button>
            </div>
        </div>
    );
};

export default AddAttendance;
