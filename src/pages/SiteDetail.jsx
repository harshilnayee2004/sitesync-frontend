import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { formatMoney, formatDate, getErrorMessage } from '../utils/format';

const PHASES = ['Foundation', 'Structure', 'Finishing', 'Complete'];
const TABS = [
    ['logs', 'Logs'],
    ['payments', 'Payments'],
    ['expenses', 'Expenses'],
    ['attendance', 'Attendance'],
    ['inventory', 'Inventory'],
];

const SiteDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [site, setSite] = useState(null);
    const [logs, setLogs] = useState([]);
    const [payments, setPayments] = useState([]);
    const [expenses, setExpenses] = useState([]);
    const [attendance, setAttendance] = useState([]);
    const [tab, setTab] = useState('logs');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [busyPayment, setBusyPayment] = useState(null);

    const loadSite = async () => {
        setLoading(true);
        setError('');
        try {
            const [siteRes, logsRes, paymentsRes, expensesRes, attendanceRes] = await Promise.all([
                API.get(`/sites/${id}`),
                API.get(`/sites/${id}/logs`),
                API.get(`/sites/${id}/payments`),
                API.get(`/sites/${id}/expenses`),
                API.get(`/sites/${id}/attendance`),
            ]);
            setSite(siteRes.data);
            setLogs(logsRes.data);
            setPayments(paymentsRes.data);
            setExpenses(expensesRes.data);
            setAttendance(attendanceRes.data);
        } catch (err) {
            setError(getErrorMessage(err, 'Unable to load site'));
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadSite();
    }, [id]);

    const refreshPayments = async () => {
        const { data } = await API.get(`/sites/${id}/payments`);
        setPayments(data);
    };

    const markPaid = async (paymentId) => {
        setBusyPayment(paymentId);
        try {
            await API.patch(`/sites/${id}/payments/${paymentId}/paid`);
            await refreshPayments();
        } catch (err) {
            alert(getErrorMessage(err, 'Error marking payment paid'));
        } finally {
            setBusyPayment(null);
        }
    };

    const sendReminder = async (paymentId) => {
        setBusyPayment(paymentId);
        try {
            const { data } = await API.post(`/sites/${id}/payments/${paymentId}/remind`);
            alert(data?.message || 'WhatsApp reminder queued.');
            await refreshPayments();
        } catch (err) {
            alert(getErrorMessage(err, 'Error sending reminder'));
        } finally {
            setBusyPayment(null);
        }
    };

    const updatePhase = async (phase) => {
        try {
            const { data } = await API.patch(`/sites/${id}/phase`, { phase });
            setSite(data);
        } catch (err) {
            alert(getErrorMessage(err, 'Error updating phase'));
        }
    };

    if (loading) return <p className="ss-sd-loading">Loading site...</p>;
    if (error) return <div className="ss-sd-container"><button onClick={() => navigate('/')} className="ss-back">Back</button><div className="ss-sd-error">{error}</div></div>;
    if (!site) return <p className="ss-sd-loading">Site not found</p>;

    const totalPaid = payments.filter(p => p.isPaid).reduce((a, b) => a + (Number(b.amount) || 0), 0);
    const totalPending = payments.filter(p => !p.isPaid).reduce((a, b) => a + (Number(b.amount) || 0), 0);
    const totalExpenses = expenses.reduce((a, b) => a + (Number(b.amount) || 0), 0);
    const budgetPercent = site.budget > 0 ? Math.round((totalExpenses / site.budget) * 100) : 0;

    return (
        <div className="ss-sd-container">
            <button onClick={() => navigate('/')} className="ss-back">Back to dashboard</button>
            <div className="ss-title-row">
                <div>
                    <h2 className="ss-sd-title">{site.name}</h2>
                    <p className="ss-meta">{site.address || 'No address'} | {site.clientName || 'No client'} | {site.clientPhone || 'No phone'}</p>
                </div>
                <span className="ss-phase-badge">{site.phase}</span>
            </div>

            <div className="ss-stats">
                <div className="ss-stat-card"><span className="ss-sd-statVal">{formatMoney(totalPaid)}</span><span className="ss-sd-statLabel">Received</span></div>
                <div className="ss-stat-card"><span className="ss-sd-statVal">{formatMoney(totalPending)}</span><span className="ss-sd-statLabel">Pending</span></div>
                <div className="ss-stat-card"><span className="ss-sd-statVal">{formatMoney(totalExpenses)}</span><span className="ss-sd-statLabel">Spent</span></div>
                <div className="ss-stat-card"><span className="ss-sd-statVal">{site.progress || 0}%</span><span className="ss-sd-statLabel">Progress</span></div>
            </div>

            <section className="ss-progress-section">
                <div className="ss-phase-row">
                    {PHASES.map(p => (
                        <button key={p} onClick={() => updatePhase(p)} className={`ss-sd-phase-btn ${site.phase === p ? "ss-active-phase" : ""}`}>{p}</button>
                    ))}
                </div>
                <div className="ss-progress-bar">
                    <div className="ss-progress-fill" style={{ width: `${Math.min(site.progress || 0, 100)}%` }} />
                </div>
                <p className="ss-progress-text">{site.progress || 0}% complete</p>

                {site.budget > 0 && (
                    <div className="ss-budget-section">
                        <p className="ss-budget-text">Budget: {formatMoney(site.budget)} | Spent: {formatMoney(totalExpenses)} ({budgetPercent}%)</p>
                        <div className="ss-budget-bar">
                            <div className="ss-budget-fill" style={{ width: `${Math.min(budgetPercent, 100)}%`, background: budgetPercent > 80 ? "var(--ss-red)" : "var(--ss-green)" }} />
                        </div>
                        {budgetPercent > 80 && <p className="ss-budget-warning">Budget warning: {budgetPercent}% used.</p>}
                    </div>
                )}
            </section>

            <div className="ss-tabs">
                {TABS.map(([t, label]) => (
                    <button key={t} className={`ss-tab ${tab === t ? "ss-active-tab" : ""}`} onClick={() => setTab(t)}>
                        {label}
                    </button>
                ))}
            </div>

            {tab === 'logs' && (
                <section>
                    <button className="ss-add-btn" onClick={() => navigate(`/site/${id}/add-log`)}>Add Log</button>
                    {logs.length === 0 && <p className="ss-empty">No logs yet.</p>}
                    {logs.map(log => (
                        <div key={log._id} className="ss-sd-card">
                            <p className="ss-note">{log.note}</p>
                            {log.photoUrl && <img src={log.photoUrl} alt="site" className="ss-photo" />}
                            <p className="ss-date">{formatDate(log.createdAt)}</p>
                        </div>
                    ))}
                </section>
            )}

            {tab === 'payments' && (
                <section>
                    <button className="ss-add-btn" onClick={() => navigate(`/site/${id}/add-payment`)}>Add Payment</button>
                    {payments.length === 0 && <p className="ss-empty">No payments yet.</p>}
                    {payments.map(p => (
                        <div key={p._id} className="ss-sd-card">
                            <div className="ss-sd-card-header">
                                <p className="ss-note">{p.milestone}</p>
                                <span className={`ss-status ${p.isPaid ? "ss-status-paid" : "ss-status-pending"}`}>{p.isPaid ? 'Paid' : 'Pending'}</span>
                            </div>
                            <p className="ss-meta">{formatMoney(p.amount)} | Due: {formatDate(p.dueDate)}</p>
                            <p className="ss-meta">{p.clientName || 'Client'} | {p.clientPhone || 'No phone'}</p>
                            <p className="ss-meta">{p.reminderCount || 0} WhatsApp reminders queued</p>
                            {p.isPaid ? (
                                <span className="ss-paid">Paid on {formatDate(p.paidOn)}</span>
                            ) : (
                                <div className="ss-actions">
                                    <button className="ss-mark-btn" onClick={() => markPaid(p._id)} disabled={busyPayment === p._id}>{busyPayment === p._id ? 'Working...' : 'Mark Paid'}</button>
                                    <button className="ss-remind-btn" onClick={() => sendReminder(p._id)} disabled={busyPayment === p._id}>{busyPayment === p._id ? 'Queueing...' : 'Queue Reminder'}</button>
                                    <button className="ss-view-btn" onClick={() => window.open(`/pay/${p._id}`, '_blank')}>View Invoice</button>
                                </div>
                            )}
                        </div>
                    ))}
                </section>
            )}

            {tab === 'expenses' && (
                <section>
                    <button className="ss-add-btn" onClick={() => navigate(`/site/${id}/add-expense`)}>Add Expense</button>
                    {expenses.length === 0 && <p className="ss-empty">No expenses yet.</p>}
                    {expenses.map(e => (
                        <div key={e._id} className="ss-sd-card">
                            <p className="ss-note">{e.material}</p>
                            <p className="ss-meta">Supplier: {e.supplier || 'N/A'} | {formatMoney(e.amount)}</p>
                            <p className="ss-date">{formatDate(e.date)}</p>
                        </div>
                    ))}
                </section>
            )}

            {tab === 'attendance' && (
                <section>
                    <button className="ss-add-btn" onClick={() => navigate(`/site/${id}/add-attendance`)}>Log Attendance</button>
                    {attendance.length === 0 && <p className="ss-empty">No attendance records yet.</p>}
                    {attendance.map(a => {
                        const presentWorkers = a.records.filter(r => r.present);
                        return (
                            <div key={a._id} className="ss-sd-card">
                                <div className="ss-sd-card-header">
                                    <span className="ss-note">{formatDate(a.date)}</span>
                                    <span className="ss-sd-status">{presentWorkers.length}/{a.records.length} Present</span>
                                </div>
                                {a.supervisorNote && <p className="ss-meta">{a.supervisorNote}</p>}
                                <div className="ss-worker-grid">
                                    {a.records.map(r => (
                                        <div key={r._id} className={`ss-worker-chip ${r.present ? "ss-worker-present" : "ss-worker-absent"}`}>
                                            <span>{r.worker?.name || 'Unknown'}</span>
                                            <small>{r.worker?.role || 'Worker'} - {r.present ? 'Present' : 'Absent'}</small>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </section>
            )}

            {tab === 'inventory' && (
                <section>
                    <button className="ss-add-btn" onClick={() => navigate(`/site/${id}/inventory`)}>Open Inventory Manager</button>
                    <p className="ss-empty">Track materials bought, used, and remaining stock.</p>
                </section>
            )}
        </div>
    );
};

export default SiteDetail;
