import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import API from '../api/axios';

const PaymentInvoice = () => {
    const { id } = useParams();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        API.get(`/payments/public/${id}`)
            .then(res => { setData(res.data); setLoading(false); })
            .catch(() => setLoading(false));
    }, [id]);

    if (loading) return <div className="ss-pi-center">Loading...</div>;
    if (!data) return <div className="ss-pi-center">Payment not found</div>;

    const { payment, owner } = data;
    const upiId = owner?.upiId || '7359273379@axl';
    const contractorName = owner?.name || 'Contractor';
    const upiLink = `upi://pay?pa=${upiId}&pn=${contractorName}&am=${payment.amount}&tn=SiteSync`;

    const openUPI = (app) => {
        const links = {
            gpay: `tez://upi/pay?pa=${upiId}&pn=${contractorName}&am=${payment.amount}&tn=SiteSync`,
            phonepe: `phonepe://pay?pa=${upiId}&pn=${contractorName}&am=${payment.amount}&tn=SiteSync`,
            paytm: `paytmmp://pay?pa=${upiId}&pn=${contractorName}&am=${payment.amount}&tn=SiteSync`,
            other: upiLink,
        };
        window.location.href = links[app];
    };

    return (
        <div className="ss-pi-container">
            <div className="ss-pi-header">
                <h2 className="ss-pi-brand">🏗️ SiteSync</h2>
            </div>

            <div className="ss-pi-card">
                <div className="ss-pi-banner" style={{ background: payment.isPaid ? "var(--ss-green)" : "var(--ss-orange)" }}>
                    <h2 className="ss-pi-status-text">{payment.isPaid ? '✅ PAID' : '⚠️ UNPAID'}</h2>
                    <p className="ss-pi-status-sub">PAYMENT — {payment.milestone?.toUpperCase()}</p>
                    {!payment.isPaid && <button className="ss-pi-pay-now" onClick={() => document.getElementById('paySection').scrollIntoView({ behavior: 'smooth' })}>Pay Now</button>}
                </div>

                <div className="ss-pi-section">
                    <p className="ss-pi-section-title">Information</p>
                    <div className="ss-pi-info-row"><span className="ss-pi-label">Site</span><span className="ss-pi-value">{payment.site?.name}</span></div>
                    <div className="ss-pi-info-row"><span className="ss-pi-label">Address</span><span className="ss-pi-value">{payment.site?.address}</span></div>
                    <div className="ss-pi-info-row"><span className="ss-pi-label">Client</span><span className="ss-pi-value">{payment.clientName}</span></div>
                    <div className="ss-pi-info-row"><span className="ss-pi-label">Contractor</span><span className="ss-pi-value">{contractorName}</span></div>
                    <div className="ss-pi-info-row"><span className="ss-pi-label">Milestone</span><span className="ss-pi-value">{payment.milestone}</span></div>
                    {payment.dueDate && <div className="ss-pi-info-row"><span className="ss-pi-label">Due Date</span><span className="ss-pi-value">{new Date(payment.dueDate).toDateString()}</span></div>}
                </div>

                <div className="ss-pi-section">
                    <p className="ss-pi-section-title">Payment</p>
                    <div className="ss-pi-info-row"><span className="ss-pi-label">Total Amount</span><span className="ss-pi-value-green">Rs {payment.amount}</span></div>
                    <div className="ss-pi-info-row"><span className="ss-pi-label">Status</span><span className="ss-pi-value" style={{ color: payment.isPaid ? "var(--ss-green)" : "var(--ss-red)" }}>{payment.isPaid ? 'Paid' : 'Pending'}</span></div>
                    {payment.isPaid && <div className="ss-pi-info-row"><span className="ss-pi-label">Paid On</span><span className="ss-pi-value-green">{new Date(payment.paidOn).toDateString()}</span></div>}
                </div>

                {!payment.isPaid && (
                    <div id="paySection" className="ss-pi-section">
                        <p className="ss-pi-section-title">Pay Using UPI</p>
                        <div className="ss-pi-upi-btns">
                            <button className="ss-pi-upi-btn" onClick={() => openUPI('gpay')} style={{ background: '#e8f5e9', color: '#2e7d32' }}><span className="ss-pi-upiText">G Pay</span></button>
                            <button className="ss-pi-upi-btn" onClick={() => openUPI('phonepe')} style={{ background: '#f3e5f5', color: '#6a1b9a' }}><span className="ss-pi-upiText">PhonePe</span></button>
                            <button className="ss-pi-upi-btn" onClick={() => openUPI('paytm')} style={{ background: '#e3f2fd', color: '#1565c0' }}><span className="ss-pi-upiText">Paytm</span></button>
                            <button className="ss-pi-upi-btn" onClick={() => openUPI('other')} style={{ background: '#f5f5f5', color: '#424242' }}><span className="ss-pi-other-icon">⋯ Other</span></button>
                        </div>

                        <p className="ss-pi-or">or scan QR code</p>
                        <div className="ss-pi-qr">
                            <QRCodeSVG value={upiLink} size={180} />
                            <p className="ss-pi-upi-id">Scan with any UPI app • {upiId}</p>
                        </div>

                        <div className="ss-pi-notice">
                            <p className="ss-pi-notice-text">⚠️ After you pay, the system will not update by itself.</p>
                            <p className="ss-pi-notice-text">You must tell your contractor that you have paid.</p>
                        </div>
                    </div>
                )}
            </div>
            <p className="ss-pi-footer">© 2026 SiteSync</p>
        </div>
    );
};

export default PaymentInvoice;
