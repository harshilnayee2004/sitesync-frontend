import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api/axios';

const AddLog = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [note, setNote] = useState('');
    const [progress, setProgress] = useState('');
    const [photo, setPhoto] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        setLoading(true);
        try {
            const formData = new FormData();
            formData.append('note', note);
            formData.append('progress', progress);
            if (photo) formData.append('photo', photo);
            await API.post(`/sites/${id}/logs`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            navigate(`/site/${id}`);
        } catch (err) {
            alert(err.response?.data?.message || 'Error adding log');
            setLoading(false);
        }
    };

    return (
        <div className="ss-container">
            <div className="ss-card">
                <h3 className="ss-title">📸 Add Daily Log</h3>
                <textarea className="ss-textarea" placeholder="What happened today? e.g. Slab casting done, 2nd floor complete" value={note} onChange={e => setNote(e.target.value)} rows={4} />
                <input className="ss-input" type="number" placeholder="Progress % (e.g. 45)" value={progress} onChange={e => setProgress(e.target.value)} min="0" max="100" />
                <input className="ss-input" type="file" accept="image/*" onChange={e => setPhoto(e.target.files[0])} />
                <button className="ss-btn" onClick={handleSubmit} disabled={loading}>
                    {loading ? 'Saving...' : 'Save Log'}
                </button>
                <button className="ss-cancel" onClick={() => navigate(`/site/${id}`)}>Cancel</button>
            </div>
        </div>
    );
};

export default AddLog;