import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

const Register = () => {
    const [form, setForm] = useState({ name: '', phone: '', password: '' });
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const { data } = await API.post('/auth/register', form);
            login(data.user, data.token);
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <div className="ss-container">
            <div className="ss-card">
                <h2 className="ss-title">🏗️ SiteSync</h2>
                <p className="ss-sub">Create your account</p>
                {error && <p className="ss-error">{error}</p>}
                <input className="ss-input" placeholder="Full Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                <input className="ss-input" placeholder="Phone Number" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                <input className="ss-input" type="password" placeholder="Password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
                <button className="ss-btn-primary" onClick={handleSubmit}>Register</button>
                <p className="ss-link">Already have an account? <Link to="/login">Login</Link></p>
            </div>
        </div>
    );
};

export default Register;