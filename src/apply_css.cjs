const fs = require('fs');

const cssAppends = `
/* --- Dashboard & Generic Replacements --- */
.ss-dashboard-container { padding: 16px; padding-bottom: 80px; max-width: 100%; margin: 0 auto; color: var(--ss-navy); animation: fadeIn 0.4s ease-out; background: var(--ss-bg); min-height: 100vh; }
.ss-header-title { font-size: 1.75rem; font-weight: 800; color: var(--ss-navy); margin: 0 0 4px 0; letter-spacing: -0.02em; }
.ss-header-subtitle { font-size: 0.9rem; color: var(--ss-text-muted); margin: 0 0 20px 0; }
.ss-section-title { font-size: 1.2rem; font-weight: 700; margin: 24px 0 16px 0; color: var(--ss-navy); }
.ss-controls-group { display: flex; flex-direction: column; gap: 12px; margin-bottom: 24px; }
.ss-search-bar { position: relative; width: 100%; }
.ss-search-icon { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); color: var(--ss-text-muted); font-size: 0.9rem; }
.ss-search-input { width: 100%; padding: 14px 14px 14px 40px; border-radius: 16px; border: none; background: white; font-size: 1rem; outline: none; box-shadow: var(--ss-shadow); transition: box-shadow 0.2s; box-sizing: border-box; }
.ss-filter-select { width: 100%; padding: 14px; border-radius: 16px; border: none; background: white; font-size: 1rem; outline: none; box-shadow: var(--ss-shadow); appearance: none; background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e"); background-repeat: no-repeat; background-position: right 14px center; background-size: 1em; }
.ss-site-stats-grid { display: flex; gap: 12px; margin-bottom: 20px; }
.ss-site-stat-card { flex: 1; background: var(--ss-bg); padding: 12px 16px; border-radius: 16px; display: flex; align-items: center; gap: 12px; border: 1px solid var(--ss-border); }
.ss-site-stat-icon { font-size: 1.5rem; background: white; padding: 8px; border-radius: 12px; box-shadow: 0 2px 4px rgba(0,0,0,0.02); }
.ss-site-stat-title { font-size: 0.7rem; color: var(--ss-text-muted); font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 2px; }
.ss-site-stat-value { font-size: 1.1rem; font-weight: 800; color: var(--ss-navy); }
.ss-pending-section { margin-top: 8px; }
.ss-pending-scroll { display: flex; gap: 16px; overflow-x: auto; margin: 0 -16px; padding: 0 16px 16px 16px; -webkit-overflow-scrolling: touch; scrollbar-width: none; }
.ss-pending-scroll::-webkit-scrollbar { display: none; }
.ss-pending-card { background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%); border-radius: 20px; padding: 16px; min-width: 260px; border: 1px solid var(--ss-orange); box-shadow: var(--ss-shadow); display: flex; flex-direction: column; gap: 12px; }
.ss-pending-name { font-weight: 700; color: var(--ss-navy); margin: 0 0 4px 0; font-size: 1.1rem; }
.ss-pending-meta { color: var(--ss-orange); font-size: 0.85rem; margin: 0 0 6px 0; }
.ss-pending-amount { color: var(--ss-red); font-weight: 800; font-size: 1.2rem; margin: 0; }
.ss-pending-actions { display: flex; gap: 8px; }
.ss-btn-paid { flex: 1; background: var(--ss-green); color: white; border: none; padding: 10px; border-radius: 12px; font-weight: 700; font-size: 0.9rem; cursor: pointer;}
.ss-btn-remind { flex: 1; background: var(--ss-navy); color: white; border: none; padding: 10px; border-radius: 12px; font-weight: 700; font-size: 0.9rem; cursor: pointer;}
.ss-sites-grid { display: grid; grid-template-columns: 1fr; gap: 20px; }
.ss-site-card { background: white; border-radius: 24px; padding: 20px; box-shadow: var(--ss-shadow); border: 1px solid var(--ss-border); position: relative; overflow: hidden; cursor: pointer;}
.ss-card-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 16px; }
.ss-site-name { font-size: 1.25rem; font-weight: 800; color: var(--ss-navy); margin: 0 0 6px 0; }
.ss-site-meta { color: var(--ss-text-muted); font-size: 0.85rem; margin: 0; }
.ss-phase-badge { padding: 6px 12px; border-radius: 20px; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; }
.ss-phase-foundation { background: #fee2e2; color: var(--ss-red); }
.ss-phase-structure { background: #fef3c7; color: var(--ss-orange); }
.ss-phase-finishing { background: #e0e7ff; color: var(--ss-navy); }
.ss-phase-complete { background: #dcfce7; color: var(--ss-green); }
.ss-card-footer { display: flex; justify-content: space-between; align-items: center; border-top: 1px dashed var(--ss-border); padding-top: 16px; }
.ss-btn-icon-delete { background: none; border: none; font-size: 1.2rem; cursor: pointer; padding: 4px; opacity: 0.6; transition: opacity 0.2s; }
.ss-empty-state { text-align: center; padding: 40px 20px; background: white; border-radius: 24px; margin-top: 24px; box-shadow: var(--ss-shadow); }
.ss-empty-icon { font-size: 3rem; margin-bottom: 16px; }
.ss-fab { position: fixed; bottom: 24px; right: 24px; width: 64px; height: 64px; border-radius: 32px; background: var(--ss-orange); color: white; font-size: 32px; font-weight: 300; border: none; box-shadow: var(--ss-shadow); display: flex; align-items: center; justify-content: center; cursor: pointer; z-index: 900; transition: transform 0.2s; }
.ss-modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(26, 26, 46, 0.6); backdrop-filter: blur(4px); display: flex; align-items: flex-end; justify-content: center; z-index: 1000; animation: fadeIn 0.2s; }
.ss-bottom-sheet { background: white; width: 100%; max-width: 600px; border-radius: 32px 32px 0 0; padding: 32px 24px; box-shadow: 0 -10px 40px rgba(0,0,0,0.2); animation: slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1); max-height: 90vh; display: flex; flex-direction: column; }
.ss-form-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
.ss-form-title { font-size: 1.5rem; font-weight: 800; margin: 0; color: var(--ss-navy); }
.ss-btn-close { background: var(--ss-bg); border: none; width: 36px; height: 36px; border-radius: 18px; font-size: 1.2rem; color: var(--ss-text-muted); font-weight: bold; cursor: pointer;}
.ss-form-scroll-area { overflow-y: auto; display: flex; flex-direction: column; gap: 16px; padding-bottom: 20px; }
.ss-input-group { display: flex; gap: 8px; }
.ss-form-input { padding: 16px; border-radius: 16px; border: 1px solid var(--ss-border); font-size: 1rem; width: 100%; box-sizing: border-box; background: var(--ss-bg); }
.ss-btn-location { background: #e0e7ff; color: var(--ss-navy); border: none; padding: 0 20px; border-radius: 16px; font-size: 1.2rem; cursor: pointer;}
.ss-btn-submit { background: var(--ss-navy); color: white; border: none; padding: 18px; border-radius: 16px; font-weight: 700; font-size: 1.1rem; margin-top: 8px; cursor: pointer;}
.ss-delete-icon { font-size: 3rem; text-align: center; margin-bottom: 16px; }
.ss-delete-title { font-size: 1.5rem; text-align: center; font-weight: 800; margin-bottom: 12px; color: var(--ss-navy);}
.ss-delete-text { text-align: center; color: var(--ss-text-muted); margin-bottom: 20px; }
.ss-delete-info-box { background: var(--ss-bg); padding: 16px; border-radius: 16px; margin-bottom: 24px; }
.ss-delete-info-text { margin: 8px 0; color: var(--ss-navy); font-weight: 500; font-size: 0.9rem; }
.ss-delete-btns { display: flex; gap: 12px; }
.ss-btn-modal-cancel { flex: 1; padding: 16px; background: var(--ss-bg); border: none; border-radius: 16px; font-weight: 700; color: var(--ss-text-muted); cursor: pointer;}
.ss-btn-modal-confirm { flex: 1; padding: 16px; background: var(--ss-red); color: white; border: none; border-radius: 16px; font-weight: 700; cursor: pointer;}
.ss-otp-box { background: var(--ss-bg); padding: 24px; border-radius: 20px; text-align: center; margin-bottom: 24px; border: 2px dashed var(--ss-border); }
.ss-otp-text { font-size: 2.5rem; font-weight: 800; color: var(--ss-navy); letter-spacing: 0.2em; font-family: monospace; }
.ss-otp-input { padding: 16px; border-radius: 16px; border: 2px solid var(--ss-border); font-size: 1.5rem; text-align: center; letter-spacing: 0.3em; font-family: monospace; font-weight: 700; width: 100%; box-sizing: border-box; margin-bottom: 20px; outline: none; }
@media (min-width: 768px) { .ss-dashboard-container { padding: 32px; max-width: 1200px; } .ss-controls-group { flex-direction: row; } .ss-search-bar { flex: 2; } .ss-filter-select { flex: 1; } .ss-sites-grid { grid-template-columns: repeat(auto-fill, minmax(350px, 1fr)); } .ss-bottom-sheet { border-radius: 32px; max-height: 80vh; margin: auto; } .ss-modal-overlay { align-items: center; } }

/* Profile, AddLog, AddPayment, AddExpense, AIAssistant Forms */
.ss-label { color: #555; font-size: 13px; font-weight: 600; margin-top: 4px; display:block; }
.ss-hint { color: var(--ss-text-muted); font-size: 12px; margin: 0 0 8px 0; }
.ss-success { color: var(--ss-green); font-size: 13px; margin:0; }
.ss-cancel { padding: 10px; background: none; border: 1px solid var(--ss-border); border-radius: 8px; cursor: pointer; color: var(--ss-text-muted); }
.ss-textarea { padding: 10px; border-radius: 8px; border: 1px solid var(--ss-border); font-size: 14px; resize: vertical; width: 100%; box-sizing:border-box;}

/* SiteDetail */
.ss-sd-container { padding: 24px; max-width: 920px; margin: 0 auto; }
.ss-loading { padding: 24px; color: var(--ss-text-muted); }
.ss-back { background: none; border: none; color: var(--ss-orange); cursor: pointer; font-size: 14px; margin-bottom: 12px; padding:0; }
.ss-title-row { display: flex; justify-content: space-between; gap: 16px; align-items: flex-start; margin-bottom: 16px; }
.ss-sd-title { color: var(--ss-navy); margin: 0 0 4px 0; font-size: 28px; }
.ss-meta { color: var(--ss-text-muted); font-size: 13px; margin: 0 0 4px 0; }
.ss-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; margin: 16px 0; }
.ss-stat { background: white; padding: 16px; border-radius: 8px; display: flex; flex-direction: column; border: 1px solid var(--ss-border); }
.ss-stat-val { font-size: 18px; font-weight: 800; color: var(--ss-navy); }
.ss-stat-label { font-size: 12px; color: var(--ss-text-muted); margin-top: 4px; }
.ss-progress-section { background: white; padding: 16px; border-radius: 8px; margin-bottom: 16px; border: 1px solid var(--ss-border); }
.ss-phase-row { display: flex; gap: 8px; margin-bottom: 12px; flex-wrap: wrap; }
.ss-phase-btn { padding: 7px 14px; border: 1px solid var(--ss-border); border-radius: 999px; background: white; cursor: pointer; font-size: 13px; }
.ss-active-phase { background: var(--ss-navy); color: white; border: 1px solid var(--ss-navy); }
.ss-progress-bar { background: var(--ss-bg); border-radius: 999px; height: 10px; margin-bottom: 8px; overflow: hidden; }
.ss-progress-fill { background: var(--ss-orange); height: 10px; border-radius: 999px; }
.ss-progress-text { color: var(--ss-text-muted); font-size: 13px; margin: 0 0 8px 0; }
.ss-budget-section { margin-top: 12px; }
.ss-budget-text { color: var(--ss-text-muted); font-size: 13px; margin: 0 0 6px 0; }
.ss-budget-bar { background: var(--ss-bg); border-radius: 999px; height: 8px; overflow: hidden; }
.ss-budget-fill { height: 8px; border-radius: 999px; }
.ss-budget-warning { color: var(--ss-red); font-size: 13px; margin-top: 6px; font-weight: 700; }
.ss-tabs { display: flex; gap: 6px; margin-bottom: 16px; flex-wrap: wrap; }
.ss-tab { padding: 9px 14px; border: 1px solid var(--ss-border); border-radius: 8px; background: white; cursor: pointer; font-size: 13px; font-weight: 700; }
.ss-active-tab { background: var(--ss-orange); color: white; border: 1px solid var(--ss-orange); }
.ss-add-btn { background: var(--ss-navy); color: white; border: none; padding: 9px 16px; border-radius: 8px; cursor: pointer; margin-bottom: 12px; font-weight: 700; }
.ss-sd-card { background: white; padding: 16px; border-radius: 8px; margin-bottom: 10px; border: 1px solid var(--ss-border); }
.ss-sd-card-header { display: flex; justify-content: space-between; gap: 12px; align-items: center; }
.ss-note { margin: 0 0 6px 0; font-weight: 700; color: var(--ss-navy); }
.ss-date { color: var(--ss-text-muted); font-size: 12px; margin: 6px 0 0 0; }
.ss-photo { width: 100%; border-radius: 8px; margin-top: 8px; max-height: 240px; object-fit: cover; }
.ss-paid { color: var(--ss-green); font-size: 13px; font-weight: 700; }
.ss-actions { display: flex; gap: 8px; margin-top: 10px; flex-wrap: wrap; }
.ss-mark-btn { background: var(--ss-green); color: white; border: none; padding: 7px 12px; border-radius: 6px; cursor: pointer; font-size: 13px; font-weight: 700; }
.ss-remind-btn { background: var(--ss-orange); color: white; border: none; padding: 7px 12px; border-radius: 6px; cursor: pointer; font-size: 13px; font-weight: 700; }
.ss-view-btn { background: var(--ss-navy); color: white; border: none; padding: 7px 12px; border-radius: 6px; cursor: pointer; font-size: 13px; font-weight: 700; }
.ss-status { border-radius: 999px; padding: 4px 9px; background: var(--ss-bg); color: var(--ss-text-muted); font-size: 12px; font-weight: 700; }
.ss-status-paid { background: #dcfce7; color: var(--ss-green); }
.ss-status-pending { background: #fee2e2; color: var(--ss-red); }
.ss-worker-grid { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
.ss-worker-chip { display: flex; flex-direction: column; padding: 8px 12px; border-radius: 8px; min-width: 100px; gap: 2px; font-size: 12px; }
.ss-worker-present { background: #f0fdf4; border: 1px solid #86efac; }
.ss-worker-absent { background: #fef2f2; border: 1px solid #fecaca; }
.ss-empty { text-align: center; color: var(--ss-text-muted); font-size: 14px; margin-top: 24px; }

/* Inventory */
.ss-inv-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
.ss-inv-alert { background: #fff3cd; border: 1px solid var(--ss-orange); border-radius: 10px; padding: 12px 16px; margin-bottom: 16px; color: #856404; font-size: 13px; }
.ss-inv-form { background: white; padding: 20px; border-radius: 14px; margin-bottom: 20px; box-shadow: var(--ss-shadow); }
.ss-inv-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 14px; }
.ss-inv-field { display: flex; flex-direction: column; gap: 5px; }
.ss-inv-actions { display: flex; gap: 10px; }
.ss-inv-empty { text-align: center; padding: 60px 0; color: var(--ss-text-muted); }
.ss-inv-list { display: flex; flex-direction: column; gap: 12px; }
.ss-inv-card { background: white; border-radius: 14px; padding: 18px 20px; box-shadow: var(--ss-shadow); border: 1px solid transparent; }
.ss-inv-card-low { border: 1px solid var(--ss-orange); background: #fffef8; }
.ss-inv-card-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 14px; }
.ss-inv-mat-name { font-weight: 700; color: var(--ss-navy); font-size: 16px; margin-right: 8px; }
.ss-inv-low-tag { background: #fff3cd; color: #856404; font-size: 11px; padding: 2px 8px; border-radius: 10px; font-weight: 600; }
.ss-inv-unit-tag { background: var(--ss-bg); color: #555; font-size: 12px; padding: 3px 10px; border-radius: 20px; font-weight: 600; }
.ss-inv-stats-row { display: flex; gap: 20px; margin-bottom: 12px; }
.ss-inv-stat { display: flex; flex-direction: column; gap: 2px; }
.ss-inv-usage-row { display: flex; gap: 8px; align-items: center; }
.ss-inv-update-btn { background: var(--ss-bg); border: none; padding: 7px 14px; border-radius: 8px; cursor: pointer; color: var(--ss-navy); font-size: 13px; font-weight: 600; }

/* AI Assistant */
.ss-ai-container { max-width: 700px; margin: 0 auto; padding: 24px; display: flex; flex-direction: column; height: calc(100vh - 60px); }
.ss-ai-chat { flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 12px; margin-bottom: 16px; }
.ss-ai-examples { background: var(--ss-bg); border-radius: 10px; padding: 16px; }
.ss-ai-ex-title { color: var(--ss-text-muted); font-size: 13px; margin: 0 0 8px 0; }
.ss-ai-ex { color: var(--ss-orange); cursor: pointer; font-size: 14px; margin: 6px 0; }
.ss-ai-msg { padding: 12px 16px; border-radius: 10px; max-width: 85%; }
.ss-ai-user { background: var(--ss-navy); color: white; align-self: flex-end; }
.ss-ai-bot { background: white; box-shadow: var(--ss-shadow); align-self: flex-start; }
.ss-ai-role { font-size: 11px; opacity: 0.7; display: block; margin-bottom: 4px; }
.ss-ai-text { margin: 0; font-size: 14px; line-height: 1.5; }
.ss-ai-input-row { display: flex; gap: 8px; }
.ss-ai-input { flex: 1; padding: 12px; border-radius: 8px; border: 1px solid var(--ss-border); font-size: 14px; }

/* Payment Invoice */
.ss-pi-center { display: flex; align-items: center; justify-content: center; height: 100vh; font-size: 16px; }
.ss-pi-header { background: var(--ss-navy); padding: 16px 24px; }
.ss-pi-brand { color: var(--ss-orange); margin: 0; font-size: 20px; }
.ss-pi-card { max-width: 480px; margin: 24px auto; background: white; border-radius: 16px; overflow: hidden; box-shadow: var(--ss-shadow); }
.ss-pi-banner { padding: 24px; position: relative; }
.ss-pi-status-text { color: white; margin: 0 0 4px 0; font-size: 24px; }
.ss-pi-status-sub { color: rgba(255,255,255,0.8); margin: 0; font-size: 13px; }
.ss-pi-pay-now { position: absolute; right: 20px; top: 50%; transform: translateY(-50%); background: rgba(255,255,255,0.3); border: none; color: white; padding: 8px 16px; border-radius: 8px; cursor: pointer; font-weight: bold; }
.ss-pi-section { padding: 20px; border-bottom: 1px solid #f0f0f0; }
.ss-pi-section-title { color: var(--ss-text-muted); font-size: 12px; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 12px 0; }
.ss-pi-info-row { display: flex; justify-content: space-between; padding: 6px 0; border-bottom: 1px solid #f9f9f9; }
.ss-pi-label { color: var(--ss-text-muted); font-size: 14px; }
.ss-pi-value { color: var(--ss-navy); font-size: 14px; font-weight: 500; }
.ss-pi-value-green { color: var(--ss-green); font-size: 14px; font-weight: 600; }
.ss-pi-upi-btns { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 16px; }
.ss-pi-upi-btn { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 12px 8px; border: 1px solid var(--ss-border); border-radius: 10px; background: white; cursor: pointer; font-size: 12px; }
.ss-pi-upi-icon { width: 32px; height: 32px; object-fit: contain; }
.ss-pi-other-icon { font-size: 24px; line-height: 1; }
.ss-pi-or { text-align: center; color: var(--ss-text-muted); font-size: 13px; margin: 16px 0; }
.ss-pi-qr { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; background: #f9f9f9; border-radius: 12px; }
.ss-pi-upi-id { color: var(--ss-text-muted); font-size: 12px; margin: 0; }
.ss-pi-notice { margin-top: 16px; padding: 12px; background: #fff9e6; border-radius: 8px; }
.ss-pi-notice-text { color: var(--ss-orange); font-size: 12px; margin: 2px 0; }
.ss-pi-footer { text-align: center; color: #aaa; font-size: 12px; margin-top: 24px; }
`;

let idx = fs.readFileSync('c:/Projects/sitesync/frontend/src/index.css', 'utf8');
if (!idx.includes('.ss-dashboard-container')) {
    fs.writeFileSync('c:/Projects/sitesync/frontend/src/index.css', idx + cssAppends);
}

// Map files and replacements
const files = [
    {
        name: 'c:/Projects/sitesync/frontend/src/pages/Profile.jsx',
        replacements: [
            [/style=\{styles\.([^}]+)\}/g, 'className="ss-$1"']
        ]
    },
    {
        name: 'c:/Projects/sitesync/frontend/src/pages/Dashboard.jsx',
        replacements: [
            [/import '\.\/Dashboard\.css';/g, ''],
            [/className="([^"]+)"/g, (m, c) => `className="${c.split(' ').map(x => x.startsWith('ss-') ? x : 'ss-'+x).join(' ')}"`]
        ]
    },
    {
        name: 'c:/Projects/sitesync/frontend/src/pages/SiteDetail.jsx',
        replacements: [
            [/style=\{\{ \.\.\.styles\.phaseBtn, \.\.\.\(site\.phase === p \? styles\.activePhase : \{\}\) \}\}/g, 'className={`ss-sd-phase-btn ${site.phase === p ? "ss-active-phase" : ""}`}`'],
            [/style=\{\{ \.\.\.styles\.progressFill, width: `\$\{Math\.min\(site\.progress \|\| 0, 100\)\}%` \}\}/g, 'className="ss-progress-fill" style={{ width: `${Math.min(site.progress || 0, 100)}%` }}'],
            [/style=\{\{ \.\.\.styles\.budgetFill, width: `\$\{Math\.min\(budgetPercent, 100\)\}%`, background: budgetPercent > 80 \? '#dc2626' : '#16a34a' \}\}/g, 'className="ss-budget-fill" style={{ width: `${Math.min(budgetPercent, 100)}%`, background: budgetPercent > 80 ? "var(--ss-red)" : "var(--ss-green)" }}'],
            [/style=\{\{ \.\.\.styles\.tab, \.\.\.\(tab === t \? styles\.activeTab : \{\}\) \}\}/g, 'className={`ss-tab ${tab === t ? "ss-active-tab" : ""}`}`'],
            [/style=\{\{ \.\.\.styles\.status, \.\.\.\(p\.isPaid \? styles\.statusPaid : styles\.statusPending\) \}\}/g, 'className={`ss-status ${p.isPaid ? "ss-status-paid" : "ss-status-pending"}`}`'],
            [/style=\{\{ \.\.\.styles\.workerChip, \.\.\.\(r\.present \? styles\.workerPresent : styles\.workerAbsent\) \}\}/g, 'className={`ss-worker-chip ${r.present ? "ss-worker-present" : "ss-worker-absent"}`}`'],
            [/style=\{styles\.([^}]+)\}/g, 'className="ss-sd-$1"'],
            [/className="ss-sd-card"/g, 'className="ss-sd-card"'],
            [/className="ss-sd-activePhase"/g, 'className="ss-active-phase"'],
        ]
    },
    {
        name: 'c:/Projects/sitesync/frontend/src/pages/AddLog.jsx',
        replacements: [
            [/style=\{styles\.([^}]+)\}/g, 'className="ss-$1"']
        ]
    },
    {
        name: 'c:/Projects/sitesync/frontend/src/pages/AddPayment.jsx',
        replacements: [
            [/style=\{\{ \.\.\.styles\.btn, opacity: loading \? 0\.7 : 1 \}\}/g, 'className="ss-btn-primary" style={{ opacity: loading ? 0.7 : 1 }}'],
            [/style=\{styles\.([^}]+)\}/g, 'className="ss-$1"']
        ]
    },
    {
        name: 'c:/Projects/sitesync/frontend/src/pages/AddExpense.jsx',
        replacements: [
            [/style=\{styles\.([^}]+)\}/g, 'className="ss-$1"']
        ]
    },
    {
        name: 'c:/Projects/sitesync/frontend/src/pages/AddAttendance.jsx',
        replacements: [
            [/className="([^"]+)"/g, (m, c) => {
                if (c.includes('ss-')) return m;
                return `className="${c.split(' ').map(x => 'ss-' + x).join(' ')}"`;
            }],
            [/className=\{`ss-status-btn \$\{attendance\[w\._id\] \? 'ss-btn-success' : 'ss-btn-danger'\}`\}/g, 'className={`ss-status-btn ${attendance[w._id] ? "ss-btn-success" : "ss-btn-danger"}`}`'],
            [/className=\{`ss-status-btn \$\{\!attendance\[w\._id\] \? 'ss-btn-success' : 'ss-status-inactive'\}`\}/g, 'className={`ss-status-btn ${!attendance[w._id] ? "ss-btn-success" : "ss-status-inactive"}`}`']
        ]
    },
    {
        name: 'c:/Projects/sitesync/frontend/src/pages/Inventory.jsx',
        replacements: [
            [/style=\{\{ \.\.\.styles\.card, \.\.\.\(isLow \? styles\.cardLow : \{\}\) \}\}/g, 'className={`ss-inv-card ${isLow ? "ss-inv-card-low" : ""}`}`'],
            [/style=\{\{ \.\.\.styles\.stat \}\}/g, 'className="ss-inv-stat"'],
            [/style=\{\{ \.\.\.styles\.statVal, color: isLow \? '#e74c3c' : '#27ae60' \}\}/g, 'className="ss-inv-statVal" style={{ color: isLow ? "var(--ss-red)" : "var(--ss-green)" }}'],
            [/style=\{\{ fontSize: '13px', color: '#aaa' \}\}/g, 'className="ss-hint"'],
            [/style=\{\{ \.\.\.styles\.progressFill, width: `\$\{Math\.min\(usedPercent, 100\)\}%`, background: isLow \? '#e74c3c' : '#f0a500' \}\}/g, 'className="ss-progress-fill" style={{ width: `${Math.min(usedPercent, 100)}%`, background: isLow ? "var(--ss-red)" : "var(--ss-orange)" }}'],
            [/style=\{styles\.([^}]+)\}/g, 'className="ss-inv-$1"']
        ]
    },
    {
        name: 'c:/Projects/sitesync/frontend/src/pages/AIAssistant.jsx',
        replacements: [
            [/style=\{\{ \.\.\.styles\.msg, \.\.\.\(msg\.role === 'user' \? styles\.userMsg : styles\.aiMsg\) \}\}/g, 'className={`ss-ai-msg ${msg.role === "user" ? "ss-ai-user" : "ss-ai-bot"}`}`'],
            [/style=\{styles\.([^}]+)\}/g, 'className="ss-ai-$1"']
        ]
    },
    {
        name: 'c:/Projects/sitesync/frontend/src/pages/PaymentInvoice.jsx',
        replacements: [
            [/style=\{\{ \.\.\.styles\.statusBanner, background: payment\.isPaid \? '#27ae60' : '#e67e22' \}\}/g, 'className="ss-pi-banner" style={{ background: payment.isPaid ? "var(--ss-green)" : "var(--ss-orange)" }}'],
            [/style=\{\{ \.\.\.styles\.value, color: payment\.isPaid \? '#27ae60' : '#e74c3c' \}\}/g, 'className="ss-pi-value" style={{ color: payment.isPaid ? "var(--ss-green)" : "var(--ss-red)" }}'],
            [/style=\{styles\.([^}]+)\}/g, 'className="ss-pi-$1"']
        ]
    },
    {
        name: 'c:/Projects/sitesync/frontend/src/components/Navbar.jsx',
        replacements: [
            [/className="([^"]+)"/g, (m, c) => `className="${c.split(' ').map(x => x.startsWith('ss-') ? x : 'ss-'+x).join(' ')}"`]
        ]
    },
    {
        name: 'c:/Projects/sitesync/frontend/src/App.jsx',
        replacements: [
            [/import '\.\/App\.css';/g, '']
        ]
    }
];

files.forEach(f => {
    if (!fs.existsSync(f.name)) return;
    let content = fs.readFileSync(f.name, 'utf8');
    f.replacements.forEach(r => {
        content = content.replace(r[0], r[1]);
    });
    // Remove const styles = { ... }; block
    content = content.replace(/const styles = \{[\s\S]*?\};\s*export default/m, 'export default');
    fs.writeFileSync(f.name, content);
});

// Delete Dashboard.css
if (fs.existsSync('c:/Projects/sitesync/frontend/src/pages/Dashboard.css')) {
    fs.unlinkSync('c:/Projects/sitesync/frontend/src/pages/Dashboard.css');
}
