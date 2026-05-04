import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { getErrorMessage } from '../utils/format';

const AddPayment = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [form, setForm] = useState({ milestone: '', amount: '', dueDate: '', clientName: '', clientPhone: '' });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        if (!form.milestone.trim()) return alert('Milestone is required');
        if (!Number(form.amount) || Number(form.amount) <= 0) return alert('Enter a valid amount');

        setLoading(true);
        try {
            const { data } = await API.post(`/sites/${id}/payments`, form);
            if (data?.message) alert(data.message);
            navigate(`/site/${id}`);
        } catch (err) {
            alert(getErrorMessage(err, 'Error adding payment'));
            setLoading(false);
        }
    };

    return (
        <div className="ss-container">
            <div className="ss-card">
                <h3 className="ss-title">Add Payment</h3>
                <p className="ss-sub">A WhatsApp reminder will be queued immediately for the client.</p>
                <label className="ss-label">Milestone</label>
                <input className="ss-input" placeholder="e.g. Foundation Complete" value={form.milestone} onChange={e => setForm({ ...form, milestone: e.target.value })} />
                <label className="ss-label">Amount (Rs)</label>
                <input className="ss-input" type="number" placeholder="e.g. 50000" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} />
                <label className="ss-label">Due Date</label>
                <input className="ss-input" type="date" value={form.dueDate} onChange={e => setForm({ ...form, dueDate: e.target.value })} />
                <label className="ss-label">Client Name</label>
                <input className="ss-input" placeholder="Who needs to pay?" value={form.clientName} onChange={e => setForm({ ...form, clientName: e.target.value })} />
                <label className="ss-label">Client WhatsApp Number</label>
                <input className="ss-input" placeholder="+91XXXXXXXXXX" value={form.clientPhone} onChange={e => setForm({ ...form, clientPhone: e.target.value })} />
                <p className="ss-hint">Leave blank to use the site's default client number.</p>
                <button className="ss-btn-primary" style={{ opacity: loading ? 0.7 : 1 }} onClick={handleSubmit} disabled={loading}>
                    {loading ? 'Saving...' : 'Save & Queue WhatsApp'}
                </button>
                <button className="ss-cancel" onClick={() => navigate(`/site/${id}`)}>Cancel</button>
            </div>
        </div>
    );
};

export default AddPayment;
