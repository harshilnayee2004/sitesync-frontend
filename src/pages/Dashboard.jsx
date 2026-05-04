import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';


const Dashboard = () => {
    const [sites, setSites] = useState([]);
    const [pendingPayments, setPendingPayments] = useState([]);
    const [form, setForm] = useState({ name: '', address: '', clientName: '', clientPhone: '', budget: '', phase: 'Foundation' });
    const [showForm, setShowForm] = useState(false);
    const [sendingReminder, setSendingReminder] = useState(null);

    // Search and Filter
    const [searchQuery, setSearchQuery] = useState('');
    const [phaseFilter, setPhaseFilter] = useState('All');

    // Delete modal state
    const [deleteModal, setDeleteModal] = useState(null);
    const [generatedOtp, setGeneratedOtp] = useState('');
    const [otpInput, setOtpInput] = useState('');
    const [deleteMsg, setDeleteMsg] = useState('');
    const [deleteLoading, setDeleteLoading] = useState(false);

    const navigate = useNavigate();

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [sitesRes, paymentsRes] = await Promise.all([
                API.get('/sites'),
                API.get('/payments/pending/all')
            ]);
            setSites(sitesRes.data);
            setPendingPayments(paymentsRes.data);
        } catch (err) {
            console.error("Error fetching data:", err);
        }
    };

    const handleCreate = async () => {
        if (!form.name) return alert('Site Name is required');
        try {
            const { data } = await API.post('/sites', form);
            setSites([...sites, data]);
            setShowForm(false);
            setForm({ name: '', address: '', clientName: '', clientPhone: '', budget: '', phase: 'Foundation' });
        } catch (err) {
            alert(err.response?.data?.message || 'Error creating site');
        }
    };

    const handleMarkPaid = async (siteId, paymentId) => {
        await API.patch(`/sites/${siteId}/payments/${paymentId}/paid`);
        setPendingPayments(pendingPayments.filter(p => p._id !== paymentId));
    };

    const handleSendReminder = async (siteId, paymentId) => {
        setSendingReminder(paymentId);
        try {
            await API.post(`/sites/${siteId}/payments/${paymentId}/remind`);
            alert('Reminder sent!');
        } catch (err) {
            alert('Error sending reminder');
        }
        setSendingReminder(null);
    };

    const openDeleteModal = (e, siteId, siteName) => {
        e.stopPropagation();
        setDeleteModal({ siteId, siteName, step: 'confirm' });
        setGeneratedOtp('');
        setOtpInput('');
        setDeleteMsg('');
    };

    const closeDeleteModal = () => {
        setDeleteModal(null);
        setGeneratedOtp('');
        setOtpInput('');
        setDeleteMsg('');
    };

    const handleGenerateOtp = async () => {
        setDeleteLoading(true);
        setDeleteMsg('');
        try {
            const { data } = await API.post(`/sites/${deleteModal.siteId}/request-delete-otp`);
            setGeneratedOtp(data.otp);
            setDeleteModal({ ...deleteModal, step: 'otp' });
            setDeleteMsg('');
        } catch (err) {
            setDeleteMsg(err.response?.data?.message || 'Error generating OTP');
        }
        setDeleteLoading(false);
    };

    const handleConfirmDelete = async () => {
        if (!otpInput.trim()) return setDeleteMsg('Please enter the OTP');
        setDeleteLoading(true);
        try {
            await API.delete(`/sites/${deleteModal.siteId}`, {
                data: { otp: otpInput }
            });
            setSites(sites.filter(s => s._id !== deleteModal.siteId));
            closeDeleteModal();
        } catch (err) {
            setDeleteMsg(err.response?.data?.message || 'Wrong OTP. Try again.');
        }
        setDeleteLoading(false);
    };

    const getCurrentLocation = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((position) => {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;
                setForm({ ...form, address: `${lat.toFixed(4)}, ${lon.toFixed(4)}` });
            });
        } else {
            alert("Geolocation is not supported by this browser.");
        }
    };

    const filteredSites = useMemo(() => {
        return sites.filter(site => {
            const matchesSearch = site.name.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesPhase = phaseFilter === 'All' || site.phase === phaseFilter;
            return matchesSearch && matchesPhase;
        });
    }, [sites, searchQuery, phaseFilter]);


    return (
        <div className="ss-dashboard-container ss-mobile-first">

            {/* Header & Controls - Mobile Optimized */}
            <div className="ss-dashboard-header">
                <div>
                    <h2 className="ss-header-title">My Sites</h2>
                    <p className="ss-header-subtitle">Manage your ongoing projects</p>
                </div>
            </div>

            <div className="ss-controls-group">
                <div className="ss-search-bar">
                    <span className="ss-search-icon">🔍</span>
                    <input 
                        className="ss-search-input" 
                        placeholder="Search sites..." 
                        value={searchQuery} 
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <select className="ss-filter-select" value={phaseFilter} onChange={(e) => setPhaseFilter(e.target.value)}>
                    <option value="All">All Phases</option>
                    <option value="Foundation">Foundation</option>
                    <option value="Structure">Structure</option>
                    <option value="Finishing">Finishing</option>
                    <option value="Complete">Complete</option>
                </select>
            </div>



            {/* Swipeable / Scrollable Pending Payments */}
            {pendingPayments.length > 0 && (
                <div className="ss-pending-section">
                    <h3 className="ss-section-title">Action Required</h3>
                    <div className="ss-pending-scroll">
                        {pendingPayments.map(p => (
                            <div key={p._id} className="ss-pending-card">
                                <div className="ss-pending-info">
                                    <h4 className="ss-pending-name">{p.site?.name || 'Unknown Site'}</h4>
                                    <p className="ss-pending-meta">{p.clientName} &bull; {p.milestone}</p>
                                    <p className="ss-pending-amount">₹{p.amount.toLocaleString('en-IN')} due</p>
                                </div>
                                <div className="ss-pending-actions">
                                    <button className="ss-btn-paid" onClick={() => handleMarkPaid(p.site._id, p._id)}>Paid</button>
                                    <button
                                        className="ss-btn-remind"
                                        onClick={() => handleSendReminder(p.site._id, p._id)}
                                        disabled={sendingReminder === p._id}
                                    >
                                        {sendingReminder === p._id ? '...' : 'Remind'}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Sites Grid */}
            <h3 className="ss-section-title">Project List</h3>
            <div className="ss-sites-grid">
                {filteredSites.map(site => (
                    <div key={site._id} className="ss-site-card" onClick={() => navigate(`/site/${site._id}`)}>
                        <div className="ss-card-header">
                            <div>
                                <h3 className="ss-site-name">{site.name}</h3>
                                <p className="ss-site-meta">📍 {site.address || 'No address'}</p>
                            </div>
                            <span className={`phase-badge phase-${site.phase?.toLowerCase()}`}>{site.phase}</span>
                        </div>
                        
                        
                        {/* Site Stats Mini Grid */}
                        <div className="ss-site-stats-grid">
                            <div className="ss-site-stat-card">
                                <span className="ss-site-stat-icon">💰</span>
                                <div>
                                    <div className="ss-site-stat-title">BUDGET</div>
                                    <div className="ss-site-stat-value">₹{(Number(site.budget)||0).toLocaleString('en-IN')}</div>
                                </div>
                            </div>
                            <div className="ss-site-stat-card" style={{borderColor: pendingPayments.filter(p => p.site?._id === site._id).length > 0 ? '#fca5a5' : '#f1f5f9'}}>
                                <span className="ss-site-stat-icon">⚠️</span>
                                <div>
                                    <div className="ss-site-stat-title">DUES</div>
                                    <div className="ss-site-stat-value" style={{color: pendingPayments.filter(p => p.site?._id === site._id).length > 0 ? '#ef4444' : '#10b981'}}>
                                        {pendingPayments.filter(p => p.site?._id === site._id).length}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="ss-card-footer">
                            <button className="ss-btn-icon-delete" onClick={(e) => openDeleteModal(e, site._id, site.name)}>🗑️ Delete Site</button>
                        </div>
                    </div>
                ))}
            </div>

            {sites.length === 0 && !searchQuery && (
                <div className="ss-empty-state">
                    <div className="ss-empty-icon">🏗️</div>
                    <h3>No sites yet</h3>
                    <p>Tap the + button to create your first project</p>
                </div>
            )}

            {sites.length > 0 && filteredSites.length === 0 && (
                <div className="ss-empty-state">
                    <p>No sites match your search.</p>
                </div>
            )}

            {/* Floating Action Button (Mobile First) */}
            <button className="ss-fab" onClick={() => setShowForm(true)}>+</button>

            {/* New Site Form Modal */}
            {showForm && (
                <div className="ss-modal-overlay" onClick={() => setShowForm(false)}>
                    <div className="ss-form-modal ss-bottom-sheet" onClick={e => e.stopPropagation()}>
                        <div className="ss-form-header">
                            <h3 className="ss-form-title">New Site</h3>
                            <button className="ss-btn-close" onClick={() => setShowForm(false)}>×</button>
                        </div>
                        <div className="ss-form-scroll-area">
                            <input className="ss-form-input" placeholder="Site Name *" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                            
                            <div className="ss-input-group">
                                <input className="ss-form-input" placeholder="Address" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
                                <button className="ss-btn-location" onClick={getCurrentLocation} title="Get Current Location">📍</button>
                            </div>

                            <input className="ss-form-input" placeholder="Client Name" value={form.clientName} onChange={e => setForm({ ...form, clientName: e.target.value })} />
                            <input className="ss-form-input" type="tel" placeholder="Client Phone (+91...)" value={form.clientPhone} onChange={e => setForm({ ...form, clientPhone: e.target.value })} />
                            <input className="ss-form-input" type="number" placeholder="Total Budget (₹)" value={form.budget} onChange={e => setForm({ ...form, budget: e.target.value })} />
                            <select className="ss-form-input" value={form.phase} onChange={e => setForm({ ...form, phase: e.target.value })}>
                                <option value="Foundation">Foundation</option>
                                <option value="Structure">Structure</option>
                                <option value="Finishing">Finishing</option>
                                <option value="Complete">Complete</option>
                            </select>
                            <button className="ss-btn-submit" onClick={handleCreate}>Create Project</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Modal */}
            {deleteModal && (
                <div className="ss-modal-overlay" onClick={closeDeleteModal}>
                    <div className="ss-delete-modal ss-bottom-sheet" onClick={e => e.stopPropagation()}>
                        {/* Modal content unchanged logically, just styled via CSS classes updated next */}
                        {deleteModal.step === 'confirm' && (
                            <>
                                <div className="ss-delete-icon">🗑️</div>
                                <h3 className="ss-delete-title">Delete Site</h3>
                                <p className="ss-delete-text">Delete <strong>"{deleteModal.siteName}"</strong>?</p>
                                <div className="ss-delete-info-box">
                                    <p className="ss-delete-info-text">✅ Data is safely archived</p>
                                    <p className="ss-delete-info-text">✅ Hidden from dashboard</p>
                                </div>
                                {deleteMsg && <p className="ss-error">{deleteMsg}</p>}
                                <div className="ss-delete-btns">
                                    <button className="ss-btn-modal-cancel" onClick={closeDeleteModal}>Cancel</button>
                                    <button className="ss-btn-modal-confirm" onClick={handleGenerateOtp} disabled={deleteLoading}>
                                        {deleteLoading ? 'Wait...' : '🔐 Generate OTP'}
                                    </button>
                                </div>
                            </>
                        )}
                        {deleteModal.step === 'otp' && (
                            <>
                                <div className="ss-delete-icon">🔐</div>
                                <h3 className="ss-delete-title">Security Code</h3>
                                <div className="ss-otp-box">
                                    <div className="ss-otp-text">{generatedOtp}</div>
                                </div>
                                <input className="ss-otp-input" placeholder="Enter OTP" value={otpInput} onChange={e => setOtpInput(e.target.value)} maxLength={6} type="number" pattern="\d*" />
                                {deleteMsg && <p className="ss-error">{deleteMsg}</p>}
                                <div className="ss-delete-btns">
                                    <button className="ss-btn-modal-cancel" onClick={closeDeleteModal}>Cancel</button>
                                    <button className="ss-btn-modal-confirm" onClick={handleConfirmDelete} disabled={deleteLoading || otpInput.length !== 6}>
                                        {deleteLoading ? 'Wait...' : '✅ Confirm'}
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;