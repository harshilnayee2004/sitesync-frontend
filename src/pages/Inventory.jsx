import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api/axios';

const LOW_STOCK_THRESHOLD = 10;

const Inventory = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [items, setItems] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({ material: '', unit: 'bags', quantityBought: '', pricePerUnit: '' });
    const [editUsage, setEditUsage] = useState({}); // { itemId: qty string }

    useEffect(() => {
        API.get(`/sites/${id}/inventory`).then(res => setItems(res.data));
    }, [id]);

    const handleAdd = async () => {
        if (!form.material.trim()) return alert('Material name required');
        try {
            const { data } = await API.post(`/sites/${id}/inventory`, form);
            setItems([...items, data]);
            setShowForm(false);
            setForm({ material: '', unit: 'bags', quantityBought: '', pricePerUnit: '' });
        } catch { alert('Error adding material'); }
    };

    const handleUpdateUsage = async (itemId) => {
        const qty = editUsage[itemId];
        if (qty === undefined || qty === '') return;
        try {
            const { data } = await API.patch(`/sites/${id}/inventory/${itemId}`, { quantityUsed: qty });
            setItems(items.map(i => i._id === itemId ? data : i));
            setEditUsage(prev => { const n = { ...prev }; delete n[itemId]; return n; });
        } catch { alert('Error updating usage'); }
    };

    const lowStockItems = items.filter(i => i.quantityRemaining < LOW_STOCK_THRESHOLD && i.quantityRemaining >= 0);

    return (
        <div className="ss-inv-container">
            <div className="ss-inv-header">
                <button className="ss-inv-back" onClick={() => navigate(`/site/${id}`)}>← Back</button>
                <h2 className="ss-inv-title">📦 Material Inventory</h2>
                <button className="ss-btn-primary" onClick={() => setShowForm(!showForm)}>+ Add Material</button>
            </div>

            {lowStockItems.length > 0 && (
                <div className="ss-inv-alert">
                    ⚠️ <strong>Low Stock Alert:</strong> {lowStockItems.map(i => `${i.material} (${i.quantityRemaining} ${i.unit} left)`).join(', ')}
                </div>
            )}

            {showForm && (
                <div className="ss-inv-form">
                    <h4 className="ss-section-title">Add New Material</h4>
                    <div className="ss-inv-grid">
                        <div className="ss-inv-field">
                            <label className="ss-label">Material Name *</label>
                            <input className="ss-input" placeholder="e.g. Cement" value={form.material} onChange={e => setForm({ ...form, material: e.target.value })} />
                        </div>
                        <div className="ss-inv-field">
                            <label className="ss-label">Unit</label>
                            <select className="ss-input" value={form.unit} onChange={e => setForm({ ...form, unit: e.target.value })}>
                                <option>bags</option><option>kg</option><option>pieces</option><option>tons</option><option>litres</option><option>sqft</option>
                            </select>
                        </div>
                        <div className="ss-inv-field">
                            <label className="ss-label">Quantity Bought</label>
                            <input className="ss-input" type="number" placeholder="e.g. 100" value={form.quantityBought} onChange={e => setForm({ ...form, quantityBought: e.target.value })} />
                        </div>
                        <div className="ss-inv-field">
                            <label className="ss-label">Price per Unit (Rs)</label>
                            <input className="ss-input" type="number" placeholder="e.g. 350" value={form.pricePerUnit} onChange={e => setForm({ ...form, pricePerUnit: e.target.value })} />
                        </div>
                    </div>
                    <div className="ss-inv-actions">
                        <button className="ss-btn-primary" onClick={handleAdd}>Save Material</button>
                        <button className="ss-cancel" onClick={() => setShowForm(false)}>Cancel</button>
                    </div>
                </div>
            )}

            {items.length === 0 && !showForm && (
                <div className="ss-inv-empty">
                    <p>📦 No materials added yet.</p>
                    <p className="ss-hint">Click "+ Add Material" to start tracking your inventory.</p>
                </div>
            )}

            <div className="ss-inv-list">
                {items.map(item => {
                    const usedPercent = item.quantityBought > 0 ? Math.round((item.quantityUsed / item.quantityBought) * 100) : 0;
                    const isLow = item.quantityRemaining < LOW_STOCK_THRESHOLD;
                    const isEditing = editUsage[item._id] !== undefined;
                    const totalCost = item.pricePerUnit > 0 ? (item.quantityBought * item.pricePerUnit) : null;
                    return (
                        <div key={item._id} className={`ss-inv-card ${isLow ? "ss-inv-card-low" : ""}`}>
                            <div className="ss-inv-card-top">
                                <div>
                                    <span className="ss-inv-mat-name">{item.material}</span>
                                    {isLow && <span className="ss-inv-low-tag">⚠ Low Stock</span>}
                                </div>
                                <span className="ss-inv-unit-tag">{item.unit}</span>
                            </div>

                            <div className="ss-inv-stats-row">
                                <div className="ss-inv-stat">
                                    <span className="ss-sd-statVal">{item.quantityBought}</span>
                                    <span className="ss-sd-statLabel">Bought</span>
                                </div>
                                <div className="ss-inv-stat">
                                    <span className="ss-sd-statVal">{item.quantityUsed}</span>
                                    <span className="ss-sd-statLabel">Used</span>
                                </div>
                                <div className="ss-inv-stat">
                                    <span className="ss-sd-statVal" style={{ color: isLow ? "var(--ss-red)" : "var(--ss-green)" }}>{item.quantityRemaining}</span>
                                    <span className="ss-sd-statLabel">Remaining</span>
                                </div>
                                {totalCost && (
                                    <div className="ss-inv-stat">
                                        <span className="ss-sd-statVal">Rs {totalCost.toLocaleString()}</span>
                                        <span className="ss-sd-statLabel">Total Cost</span>
                                    </div>
                                )}
                            </div>

                            <div className="ss-progress-bar">
                                <div className="ss-progress-fill" style={{ width: `${Math.min(usedPercent, 100)}%`, background: isLow ? "var(--ss-red)" : "var(--ss-orange)" }} />
                            </div>
                            <p className="ss-progress-text">{usedPercent}% used</p>

                            <div className="ss-inv-usage-row">
                                {isEditing ? (
                                    <>
                                        <input
                                            className="ss-input"
                                            type="number"
                                            placeholder={`Add used qty (${item.unit})`}
                                            value={editUsage[item._id]}
                                            onChange={e => setEditUsage({ ...editUsage, [item._id]: e.target.value })}
                                            autoFocus
                                        />
                                        <button className="ss-btn-success" onClick={() => handleUpdateUsage(item._id)}>Save</button>
                                        <button className="ss-cancel" onClick={() => setEditUsage(prev => { const n = { ...prev }; delete n[item._id]; return n; })}>✕</button>
                                    </>
                                ) : (
                                    <button className="ss-inv-update-btn" onClick={() => setEditUsage({ ...editUsage, [item._id]: '' })}>
                                        + Update Used Qty
                                    </button>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Inventory;