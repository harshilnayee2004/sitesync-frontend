import { useState, useEffect } from 'react';
import API from '../api/axios';

const Profile = () => {
    const [form, setForm] = useState({ name: '', phone: '', upiId: '' });
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        API.get('/profile').then(res => setForm({
            name: res.data.name || '',
            phone: res.data.phone || '',
            upiId: res.data.upiId || '',
        }));
    }, []);

    const handleSave = async () => {
        try {
            await API.put('/profile', form);
            setSaved(true);
            setTimeout(() => setSaved(false), 3000);
        } catch (err) {
            alert('Error saving profile');
        }
    };

    return (
        <div className="ss-container">
            <div className="ss-card">
                <h2 className="ss-title">👷 My Profile</h2>
                <p className="ss-sub">Update your details and UPI ID for payment links</p>
                <label className="ss-label">Full Name</label>
                <input className="ss-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                <label className="ss-label">Phone Number</label>
                <input className="ss-input" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                <label className="ss-label">UPI ID</label>
                <input className="ss-input" placeholder="e.g. 7359273379@axl" value={form.upiId} onChange={e => setForm({ ...form, upiId: e.target.value })} />
                <p className="ss-hint">This UPI ID will appear in all payment links sent to clients</p>
                {saved && <p className="ss-success">✅ Profile saved successfully!</p>}
                <button className="ss-btn" onClick={handleSave}>Save Profile</button>
            </div>
        </div>
    );
};

export default Profile;