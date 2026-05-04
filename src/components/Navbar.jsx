import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="ss-navbar">
            <Link to="/" className="ss-app-brand">🏗️ SiteSync</Link>
            {user && (
                <div className="ss-nav-actions">
                    <Link to="/ai" className="ss-nav-link">🤖 AI</Link>
                    <Link to="/profile" className="ss-nav-link">⚙️ Profile</Link>
                    <span className="ss-nav-user">👷 {user.name}</span>
                    <button onClick={handleLogout} className="ss-btn-primary ss-btn-danger">Logout</button>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
