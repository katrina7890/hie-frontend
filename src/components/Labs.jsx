import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, User, FlaskConical, Pill, Wallet, Users, 
  ShieldCheck, Server, Bell, Plus, Search, Check, Clock, AlertTriangle
} from 'lucide-react';

const Labs = () => {
  const navigate = useNavigate();
  
  // Function to handle navigation to referrals
  const handleReferralsClick = (e) => {
    e.preventDefault();
    navigate('/referrals');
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
            <div className="item active">
              <FlaskConical size={18} />
              <span>Labs</span>
            </div>
            <Link to="/pharmacy" className="item">
              <Pill size={18} />
              <span>Pharmacy</span>
            </Link>
            <Link to="/billing-claims" className="item">
              <Wallet size={18} />
              <span>Billing & Claims</span>
            </Link>
          </div>
          <div className="group">
            <div className="label">Operations</div>
            <Link to="/referrals" className="item" onClick={handleReferralsClick}>
              <Users size={18} />
              <span>Referrals</span>
            </Link>
            <Link to="/consent-privacy" className="item">
              <ShieldCheck size={18} />
              <span>Consent & Privacy</span>
            </Link>
            <div className="item">
              <Server size={18} />
              <span>Admin / IT</span>
            </div>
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
            <div className="field">Search orders, Rx, patient, or HIE ID</div>
          </div>
          <div className="actions">
            <div className="badge">LIS & Pharmacy: Live</div>
            <button className="btn">
              <Bell size={18} /> <span>Notifications</span>
            </button>
          </div>
        </div>

        <div className="content">
          <div className="col left">
            <div className="panel">
              <div className="section-header">
                <div className="title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <FlaskConical size={18} />
                  <span>Lab Orders & Results</span>
                </div>
                <div className="actions">
                  <button className="btn primary">
                    <Plus size={16} /> <span>New Order</span>
                  </button>
                </div>
              </div>
              
              <div className="filters">
                <div className="chip active">All</div>
                <div className="chip">Collected</div>
                <div className="chip">In transit</div>
                <div className="chip">Processing</div>
                <div className="chip">Ready</div>
              </div>

              <div className="header-card">
                <img 
                  src="https://app.banani.co/avatar2.jpg" 
                  alt="patient" 
                  className="avatar"
                />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600 }}>
                    Sarah K <span className="pill">HIE-932510</span>
                  </div>
                  <div className="note">Female • 34y • Mulago OPD</div>
                </div>
                <div className="badge">Real-time</div>
              </div>

              <div className="list">
                <div className="list-row">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <div style={{ fontWeight: 600 }}>Order #L-10021 • Full Blood Count</div>
                    <div className="note">Sample: Collected • Collected 10:22 • Courier: En route</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div className="status-pill">
                      <Clock size={14} /> Processing
                    </div>
                    <button className="btn small">Details</button>
                  </div>
                </div>

                <div className="list-row">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <div style={{ fontWeight: 600 }}>Order #L-10022 • Liver Function Test</div>
                    <div className="note">Sample: In transit • Last update 09:55</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div className="status-pill warn">
                      <AlertTriangle size={14} /> Delayed
                    </div>
                    <button className="btn small">Track</button>
                  </div>
                </div>

                <div className="list-row">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <div style={{ fontWeight: 600 }}>Order #L-10019 • C-Reactive Protein</div>
                    <div className="note">Result posted 08:41 • Flags: None</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div className="status-pill success">
                      <Check size={14} /> Ready
                    </div>
                    <button className="btn small">View</button>
                  </div>
                </div>
              </div>

              <div className="subhead">
                <div className="metric">3 orders today</div>
                <div className="note">Updates from connected LIS are shown instantly</div>
              </div>
            </div>
          </div>

          <div className="col right">
            <div className="panel">
              <div className="section-header">
                <div className="title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Pill size={18} />
                  <span>Pharmacy</span>
                </div>
                <div className="actions">
                  <button className="btn primary small">
                    <Plus size={14} /> <span>New E‑Rx</span>
                  </button>
                </div>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', padding: '12px' }}>
                <div>
                  <div className="metric">Patient</div>
                  <div className="input">HIE-932510 • Sarah K</div>
                </div>
                <div>
                  <div className="metric">Prescriber</div>
                  <div className="input">Dr. A. Namusoke</div>
                </div>
              </div>

              <div className="list">
                <div className="list-row">
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{ fontWeight: 600 }}>Rx #P-77210 • Amlodipine 5mg</div>
                    <div className="note">Dose: 1 tab daily • Qty: 30 • Interaction check: Clear</div>
                  </div>
                  <div className="status-pill success">Dispensed</div>
                </div>

                <div className="list-row">
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{ fontWeight: 600 }}>Rx #P-77244 • Ibuprofen 400mg</div>
                    <div className="note">Potential interaction with Amlodipine</div>
                  </div>
                  <div className="status-pill warn">Review</div>
                </div>

                <div className="list-row">
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{ fontWeight: 600 }}>Rx #P-77251 • Hydrochlorothiazide 25mg</div>
                    <div className="note">Stock: Low at Mulago Pharmacy</div>
                  </div>
                  <div className="status-pill">Low stock</div>
                </div>
              </div>

              <div className="subhead">
                <div className="metric">E-prescriptions</div>
                <div className="badge">Stock feed: Live</div>
              </div>
            </div>

            <div className="panel">
              <div className="section-header">
                <div className="title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Bell size={18} />
                  <span>Notifications</span>
                </div>
              </div>
              <div className="list">
                <div className="list-row">
                  <div>CRP result ready for HIE-932510</div>
                  <button className="btn small">Open</button>
                </div>
                <div className="list-row">
                  <div>Drug interaction flagged: Ibuprofen + Amlodipine</div>
                  <button className="btn small">Review</button>
                </div>
                <div className="list-row">
                  <div>LFT shipment delayed • Route #KLA-12</div>
                  <button className="btn small">Track</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Labs;
