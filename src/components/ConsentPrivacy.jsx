import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  User, 
  FlaskConical, 
  Pill, 
  Wallet, 
  Users, 
  ShieldCheck, 
  Server, 
  Bell,
  LogOut,
  Search,
  ShieldAlert,
  List,
  ChevronLeft
} from 'lucide-react';
import './ConsentPrivacy.css';

const ConsentPrivacy = () => {
  const navigate = useNavigate();
  const [showAccessHistory, setShowAccessHistory] = useState(false);
  const [showBreakGlass, setShowBreakGlass] = useState(false);
  const [consentActive, setConsentActive] = useState(true);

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
            <div className="item">
              <Pill size={18} />
              <span>Pharmacy</span>
            </div>
            <div className="item">
              <Wallet size={18} />
              <span>Billing & Claims</span>
            </div>
          </div>
          <div className="group">
            <div className="label">Operations</div>
            <div className="item active">
              <ShieldCheck size={18} />
              <span>Consent & Privacy</span>
            </div>
            <Link to="/referrals" className="item">
              <Users size={18} />
              <span>Referrals</span>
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
            <div className="field">Search by NIN, Phone, or HIE ID</div>
          </div>
          <div className="actions">
            <div className="badge">v2.4.1</div>
            <button className="btn">
              <Bell size={18} /> <span>Alerts</span>
            </button>
            <button className="btn">
              <LogOut size={18} /> <span>Logout</span>
            </button>
          </div>
        </div>

        <div className="content">
          <div className="panel" style={{ flex: 1 }}>
            <div className="section-header">
              <div className="title">Consent & Privacy</div>
              <div className="actions">
                <button 
                  className="btn destructive"
                  onClick={() => setShowBreakGlass(true)}
                >
                  <ShieldAlert size={16} />
                  Emergency Break-Glass
                </button>
              </div>
            </div>
            
            <div className="header-card">
              <img
                className="avatar"
                src="https://app.banani.co/avatar2.jpg"
                alt="patient"
              />
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <div style={{ fontWeight: '600' }}>Sarah K</div>
                  <div className="pill">HIE-932510</div>
                </div>
                <div className="note">Female • 34y • Mulago OPD</div>
              </div>
              <div className={`status-pill ${consentActive ? 'success' : ''}`}>
                {consentActive ? 'Consent Active' : 'Consent Inactive'}
              </div>
            </div>

            <div className="grid">
              <div className="panel" style={{ display: 'flex', flexDirection: 'column' }}>
                <div className="section-header">
                  <div className="title">Consent Status</div>
                </div>
                <div className="form">
                  <div className="row">
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <div style={{ fontWeight: '600' }}>Overall Consent</div>
                      <div className="note">
                        Toggle to set patient's consent to Active or Inactive for HIE sharing.
                      </div>
                    </div>
                    <div className="toggle">
                      <div 
                        className={`switch ${consentActive ? 'active' : ''}`}
                        onClick={() => setConsentActive(!consentActive)}
                      />
                      <div className={`status-pill ${consentActive ? 'success' : ''}`}>
                        {consentActive ? 'Active' : 'Inactive'}
                      </div>
                    </div>
                  </div>
                  <div className="list" style={{ paddingTop: 0 }}>
                    <div className="list-row">
                      <div>Share labs with referred facilities</div>
                      <div className="status-pill success">Allowed</div>
                    </div>
                    <div className="list-row">
                      <div>Share medications with insurers</div>
                      <div className="status-pill">Limited</div>
                    </div>
                    <div className="list-row">
                      <div>Mask sensitive diagnoses without explicit consent</div>
                      <div className="status-pill warn">Restricted</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="panel">
                <div className="section-header">
                  <div className="title">Audit & Actions</div>
                </div>
                <div className="form">
                  <button 
                    className="btn"
                    onClick={() => setShowAccessHistory(true)}
                  >
                    <List size={16} /> View Access History
                  </button>
                  <div className="note">
                    Audit log shows who accessed this record, when, from which
                    facility, and purpose of use.
                  </div>
                  <button 
                    className="btn destructive"
                    onClick={() => setShowBreakGlass(true)}
                  >
                    <ShieldAlert size={16} />
                    Emergency Break-Glass
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      {showAccessHistory && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Access History</h3>
              <div className="badge">Audit log</div>
              <button className="close-btn" onClick={() => setShowAccessHistory(false)}>
                &times;
              </button>
            </div>
            <div className="modal-body">
              <div className="access-log">
                {accessLogs.map((log, index) => (
                  <div key={index} className="log-entry">
                    <div className="log-header">
                      <img src={log.avatar} alt={log.user} className="log-avatar" />
                      <div>
                        <div className="log-user">{log.user}</div>
                        <div className="log-details">{log.details}</div>
                      </div>
                    </div>
                    <div className="log-time">{log.time}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="modal-footer">
              <button 
                className="btn"
                onClick={() => setShowAccessHistory(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {showBreakGlass && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Emergency Break-Glass</h3>
              <div className="badge">Requires reason</div>
              <button className="close-btn" onClick={() => setShowBreakGlass(false)}>
                &times;
              </button>
            </div>
            <div className="modal-body">
              <div className="warning-text">
                Use only in life-threatening situations. Your action will be
                fully audited.
              </div>
              <div className="form-group">
                <label>Reason (required)</label>
                <textarea 
                  className="form-control"
                  placeholder="Enter the reason for emergency access"
                  rows="3"
                />
              </div>
              <div className="legal-notice">
                <h4>Uganda Data Protection Act Notice</h4>
                <p>
                  Access to sensitive records will be temporarily granted and
                  recorded with your user ID, timestamp, patient ID, and facility
                  under the Uganda Data Protection and Privacy Act. Misuse may
                  result in penalties, including loss of access and disciplinary
                  action.
                </p>
              </div>
            </div>
            <div className="modal-footer">
              <button 
                className="btn"
                onClick={() => setShowBreakGlass(false)}
              >
                Cancel
              </button>
              <button 
                className="btn primary"
                onClick={() => {
                  // Handle break-glass action
                  setShowBreakGlass(false);
                  // Add your break-glass logic here
                }}
              >
                <ShieldCheck size={16} /> Proceed
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ConsentPrivacy;
