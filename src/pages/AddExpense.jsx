import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api/axios';

const AddExpense = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [form, setForm] = useState({ material: '', supplier: '', amount: '', date: '' });

    const handleSubmit = async () => {
        try {
            await API.post(`/sites/${id}/expenses`, form);
            navigate(`/site/${id}`);
        } catch (err) {
            alert(err.response?.data?.message || 'Error adding expense');
        }
    };

    return (
        <div className="ss-container">
            <div className="ss-card">
                <h3 className="ss-title">🧾 Add Expense</h3>
                <input className="ss-input" placeholder="Material (e.g. Cement, Steel)" value={form.material} onChange={e => setForm({ ...form, material: e.target.value })} />
                <input className="ss-input" placeholder="Supplier Name" value={form.supplier} onChange={e => setForm({ ...form, supplier: e.target.value })} />
                <input className="ss-input" type="number" placeholder="Amount (Rs)" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} />
                <input className="ss-input" type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
                <button className="ss-btn" onClick={handleSubmit}>Save Expense</button>
                <button className="ss-cancel" onClick={() => navigate(`/site/${id}`)}>Cancel</button>
            </div>
        </div>
    );
};

export default AddExpense;