import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, User, FlaskConical, Pill, Wallet, Users, 
  ShieldCheck, Server, Bell, Search, Send, RefreshCw, 
  ShieldAlert, Inbox, ChartLine, Plus, X, Check, AlertTriangle
} from 'lucide-react';
import './BillingClaims.css';

const BillingClaims = () => {
  const navigate = useNavigate();
  const [diagnosisItems, setDiagnosisItems] = useState([
    { id: 1, code: 'I10', description: 'Essential (primary) hypertension', type: 'Primary' },
    { id: 2, code: 'R07.9', description: 'Chest pain, unspecified', type: 'Secondary' }
  ]);
  
  const [procedureItems, setProcedureItems] = useState([
    { id: 1, code: '93000', description: 'Electrocardiogram, routine', price: 25000, quantity: 1, total: 25000 },
    { id: 2, code: '85027', description: 'CBC, automated', price: 20000, quantity: 1, total: 20000 }
  ]);

  const [validations, setValidations] = useState([
    { id: 1, message: 'Missing: Policy number', type: 'error' },
    { id: 2, message: 'Diagnosis R07.9 may require justification', type: 'warning' },
    { id: 3, message: 'Procedure 93000 requires encounter date within 7 days', type: 'warning' }
  ]);

  const [submissions, setSubmissions] = useState([
    { id: 1, ref: 'CLM-2025-1145', status: 'pending', message: 'Current claim' },
    { id: 2, status: 'awaiting', message: 'Insurer response' },
    { id: 3, ref: 'CLM-2025-1102', status: 'accepted', message: 'Previous claim' },
    { id: 4, ref: 'CLM-2025-1088', status: 'rejected', message: 'Previous claim' }
  ]);

  const kpis = [
    { id: 1, label: 'First-pass acceptance', value: '92%', sublabel: 'Last 30 days' },
    { id: 2, label: 'Turnaround time', value: '3.2 days', sublabel: 'Submission → decision' }
  ];

  const getStatusPill = (status) => {
    switch(status) {
      case 'accepted':
        return <span className="status-pill success"><Check size={14} /> Accepted</span>;
      case 'rejected':
        return <span className="status-pill danger"><X size={14} /> Rejected</span>;
      case 'pending':
        return <span className="status-pill">Pending</span>;
      case 'awaiting':
        return <span className="status-pill">Awaiting</span>;
      case 'error':
        return <span className="status-pill danger">Error</span>;
      case 'warning':
        return <span className="status-pill warn"><AlertTriangle size={14} /> Warning</span>;
      default:
        return <span className="status-pill">{status}</span>;
    }
  };

  return (
    <div className="app">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="logo">
          <div className="mark"></div>
          <div className="title">Uganda HIE</div>
        </div>
        <div className="nav">
          <div className="group">
            <div className="label">Main</div>
            <Link to="/dashboard" className="item">
              <LayoutDashboard size={18} />
              <span>Clinician</span>
            </Link>
            <Link to="/patient/summary" className="item">
              <User size={18} />
              <span>Patient Summary</span>
            </Link>
            <Link to="/labs" className="item">
              <FlaskConical size={18} />
              <span>Labs</span>
            </Link>
            <Link to="/pharmacy" className="item">
              <Pill size={18} />
              <span>Pharmacy</span>
            </Link>
            <Link to="/billing-claims" className="item active">
              <Wallet size={18} />
              <span>Billing & Claims</span>
            </Link>
          </div>
          <div className="group">
            <div className="label">Operations</div>
            <Link to="/referrals" className="item">
              <Users size={18} />
              <span>Referrals</span>
            </Link>
            <Link to="/consent-privacy" className="item">
              <ShieldCheck size={18} />
              <span>Consent & Privacy</span>
            </Link>
            <Link to="/admin" className="item">
              <Server size={18} />
              <span>Admin / IT</span>
            </Link>
          </div>
        </div>
        <div className="user">
          <img src="https://app.banani.co/avatar1.jpeg" alt="user" />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '13px', fontWeight: '600' }}>Dr. A. Namusoke</div>
            <div className="note">Mulago Hospital</div>
          </div>
          <div className="badge">Online</div>
        </div>
      </div>

      {/* Main Content */}
      <div className="main">
        <div className="topbar">
          <div className="search">
            <Search size={18} />
            <div className="field">Search patient, claim, or HIE ID</div>
          </div>
          <div className="actions">
            <div className="badge">Claims: Connected</div>
            <button className="btn">
              <Bell size={18} /> <span>Alerts</span>
            </button>
          </div>
        </div>

        <div className="content">
          <div className="cols" style={{ alignItems: 'start' }}>
            {/* Left Column - Claim Form */}
            <div className="panel">
              <div className="section-header">
                <div className="title">
                  <span className="header-inline">
                    <Wallet size={18} />
                    Digital Claim Builder
                  </span>
                </div>
                <div className="actions">
                  <button className="btn">
                    <RefreshCw size={16} /> Re-validate
                  </button>
                  <button className="btn primary">
                    <Send size={16} /> Submit Claim
                  </button>
                </div>
              </div>
              
              <div className="form">
                <div className="field-row">
                  <div>
                    <div className="label">Patient</div>
                    <div className="input">Sarah K • HIE-932510</div>
                    <div className="hint">Auto-filled from patient record</div>
                  </div>
                  <div>
                    <div className="label">Payer</div>
                    <div className="input">Jubilee Insurance</div>
                  </div>
                </div>
                
                <div className="field-row">
                  <div>
                    <div className="label">Policy number</div>
                    <input type="text" className="input" placeholder="Enter policy #" />
                  </div>
                  <div>
                    <div className="label">Facility</div>
                    <div className="input">Mulago National Referral</div>
                  </div>
                </div>
                
                <div className="grid-3">
                  <div>
                    <div className="label">Encounter date</div>
                    <div className="input">2025-10-03</div>
                  </div>
                  <div>
                    <div className="label">Attending clinician</div>
                    <div className="input">Dr. A. Namusoke</div>
                  </div>
                  <div>
                    <div className="label">Authorization</div>
                    <div className="input">Pre-auth: Not required</div>
                  </div>
                </div>
                
                <div>
                  <div className="label">Diagnosis codes (ICD-10)</div>
                  <div className="items-table">
                    <div className="row header">
                      <div className="cell">Code & Description</div>
                      <div className="cell tiny">Type</div>
                      <div className="cell">Modifier</div>
                      <div className="cell">Units</div>
                      <div className="cell">Action</div>
                    </div>
                    {diagnosisItems.map(item => (
                      <div key={item.id} className="row">
                        <div className="cell">{item.code} • {item.description}</div>
                        <div className="cell tiny">{item.type}</div>
                        <div className="cell">
                          <select className="input" style={{ width: '100%' }}>
                            <option>None</option>
                            <option>Modifier 1</option>
                            <option>Modifier 2</option>
                          </select>
                        </div>
                        <div className="cell">
                          <input type="number" className="input" defaultValue="1" min="1" style={{ width: '60px' }} />
                        </div>
                        <div className="cell">
                          <button className="btn ghost" style={{ padding: '4px 8px' }}>
                            <X size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                    <div className="hint">Add ICD-10 code</div>
                  </div>
                </div>
                
                <div>
                  <div className="label">Procedure codes (CPT/HCPCS)</div>
                  <div className="items-table">
                    <div className="row header">
                      <div className="cell">Code & Description</div>
                      <div className="cell">Price</div>
                      <div className="cell">Qty</div>
                      <div className="cell">Total</div>
                      <div className="cell">Action</div>
                    </div>
                    {procedureItems.map(item => (
                      <div key={item.id} className="row">
                        <div className="cell">{item.code} • {item.description}</div>
                        <div className="cell">UGX {item.price.toLocaleString()}</div>
                        <div className="cell">
                          <input 
                            type="number" 
                            className="input" 
                            value={item.quantity} 
                            min="1" 
                            style={{ width: '60px' }} 
                            onChange={(e) => {
                              const newQty = parseInt(e.target.value) || 1;
                              setProcedureItems(procedureItems.map(p => 
                                p.id === item.id 
                                  ? { ...p, quantity: newQty, total: p.price * newQty }
                                  : p
                              ));
                            }}
                          />
                        </div>
                        <div className="cell">UGX {item.total.toLocaleString()}</div>
                        <div className="cell">
                          <button 
                            className="btn ghost" 
                            style={{ padding: '4px 8px' }}
                            onClick={() => setProcedureItems(procedureItems.filter(p => p.id !== item.id))}
                          >
                            <X size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                    <div className="hint">Add CPT/HCPCS code</div>
                  </div>
                </div>
                
                <div className="totals">
                  <div>
                    <div className="label">Notes to payer</div>
                    <textarea className="input" rows="3" style={{ width: '100%' }}></textarea>
                  </div>
                  <div className="panel" style={{ padding: '10px' }}>
                    <div className="label">Totals</div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div className="subtle">Subtotal</div>
                      <div>UGX {procedureItems.reduce((sum, item) => sum + item.total, 0).toLocaleString()}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '8px' }}>
                      <div className="subtle">Copay</div>
                      <div>UGX 0</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '8px', paddingTop: '8px', borderTop: '1px solid var(--border)' }}>
                      <div className="subtle">Total claim</div>
                      <div className="pill">
                        UGX {procedureItems.reduce((sum, item) => sum + item.total, 0).toLocaleString()}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Right Column - Validation & Status */}
            <div className="panel">
              <div className="section-header">
                <div className="title">
                  <span className="header-inline">
                    <ShieldAlert size={18} />
                    Validation
                  </span>
                </div>
              </div>
              <div className="list">
                {validations.map(validation => (
                  <div key={validation.id} className="list-row">
                    <div>{validation.message}</div>
                    {validation.type === 'error' ? (
                      <span className="status-pill danger">Error</span>
                    ) : (
                      <span className="status-pill warn"><AlertTriangle size={14} /> Warning</span>
                    )}
                  </div>
                ))}
              </div>
              
              <div className="section-header">
                <div className="title">
                  <span className="header-inline">
                    <Inbox size={18} />
                    Submission Status
                  </span>
                </div>
              </div>
              <div className="list">
                {submissions.map(submission => (
                  <div key={submission.id} className="list-row">
                    <div>
                      {submission.ref ? `${submission.message} • Ref ${submission.ref}` : submission.message}
                    </div>
                    {getStatusPill(submission.status)}
                  </div>
                ))}
              </div>
              
              <div className="section-header">
                <div className="title">
                  <span className="header-inline">
                    <ChartLine size={18} />
                    KPIs
                  </span>
                </div>
              </div>
              <div className="kpis">
                {kpis.map(kpi => (
                  <div key={kpi.id} className="kpi">
                    <div className="label">{kpi.label}</div>
                    <div className="value">{kpi.value}</div>
                    <div className="subtle">{kpi.sublabel}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BillingClaims;
