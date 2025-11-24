import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  User, FileText, LayoutDashboard, FlaskConical, Pill, Wallet, 
  Users, ShieldCheck, Server, Bell, LogOut, Send, Lock, Search, Activity,
  ChevronDown, ChevronRight, Plus, AlertCircle, CheckCircle, Clock, XCircle
} from 'lucide-react';
import { Icon } from '@iconify/react';
import './PatientSummary.css';

const PatientSummary = () => {
  const [activeTab, setActiveTab] = useState('Encounters');
  
  const tabs = [
    'Encounters', 'Referrals', 'Labs', 'Prescriptions', 
    'Pharmacy History', 'Billing & Claims', 'Diseases'
  ];

  const events = [
    {
      id: 1,
      title: 'OPD Encounter • Mulago OPD',
      date: '03 Oct 2025',
      details: 'Vitals: BP 162/98 • HR 92 • BMI 27.4',
      treatment: 'Dx: Hypertension, Type 2 Diabetes • Rx: Amlodipine, Metformin'
    },
    {
      id: 2,
      title: 'Lab Panel • FBC, LFT',
      status: 'Completed',
      details: 'FBC normal • LFT normal • Ordering clinician: Dr. A. Namusoke'
    },
    {
      id: 3,
      title: 'Referral to Cardiology',
      status: 'Pending visit',
      details: 'Reason: Persistent elevated BP despite therapy'
    },
    {
      id: 4,
      title: 'Pharmacy dispense • Mulago Pharmacy',
      status: 'Dispensed',
      details: 'Amlodipine 10 mg • Metformin 500 mg • 30-day supply'
    }
  ];

  const referrals = [
    { id: 1, name: 'Cardiology • Mulago', status: 'Pending' },
    { id: 2, name: 'Imaging • Mbarara', status: 'Completed' },
    { id: 3, name: 'Lab • Nakasero', status: 'Completed' }
  ];

  const conditions = [
    'Hypertension • dx 2023',
    'Type 2 Diabetes • dx 2024',
    'Allergy: Penicillin'
  ];

  const prescriptions = [
    { id: 1, name: 'Amlodipine 10 mg • OD', status: 'On Tx' },
    { id: 2, name: 'Metformin 500 mg • BD', status: 'On Tx' },
    { id: 3, name: 'Diazepam 5 mg • PRN', status: 'Review' }
  ];

  const labTests = [
    { id: 1, name: 'FBC • 02 Oct 2025', status: 'Normal' },
    { id: 2, name: 'LFT • 20 Sep 2025', status: 'Normal' },
    { id: 3, name: 'HbA1c • 15 Aug 2025', status: '8.1%' }
  ];

  const labsAndImaging = [
    { id: 1, name: 'Latest lab: FBC', status: 'Normal' },
    { id: 2, name: 'HbA1c trend', status: 'Rising' },
    { id: 3, name: 'Imaging: Chest X-ray', status: 'No acute findings' }
  ];

  const pharmacyHistory = [
    { id: 1, name: 'Metformin 500 mg', detail: '3 refills • 2 facilities' },
    { id: 2, name: 'Amlodipine 10 mg', detail: 'Adherent • 90% pick-ups' },
    { id: 3, name: 'Diazepam 5 mg', status: 'High abuse risk' }
  ];

  const billingClaims = [
    { id: 1, name: 'Recent claim • OPD visit', status: 'Accepted' },
    { id: 2, name: 'Lab bundle claim', status: 'Pending' },
    { id: 3, name: 'Pharmacy claim', status: 'Not submitted' }
  ];

  const riskSafety = [
    { id: 1, name: 'Cardio-metabolic risk', status: 'Moderate' },
    { id: 2, name: 'Drug interaction alerts', status: 'None active' },
    { id: 3, name: 'Missed visits', status: '1 in 12 months' }
  ];

  const StatusPill = ({ status, children }) => {
    let statusClass = '';
    if (status === 'Completed' || status === 'Accepted' || status === 'Normal' || status === 'No acute findings' || status === 'None active') {
      statusClass = 'success';
    } else if (status === 'Pending' || status === 'Review' || status === 'Rising' || status === 'Moderate') {
      statusClass = 'warn';
    } else if (status === 'Dispensed' || status === 'On Tx') {
      statusClass = 'info';
    }
    
    return (
      <div className={`status-pill ${statusClass}`}>
        {status || children}
      </div>
    );
  };

  return (
    <div className="app">
      <div className="sidebar">
        <div className="logo">
          <div className="mark"></div>
          <div className="title">Uganda HIE</div>
        </div>
        <div className="nav">
          <div className="group">
            <div className="label">Main</div>
            <Link to="/dashboard" className="item">
              <Icon icon="lucide:layout-dashboard" />
              <span>Clinician</span>
            </Link>
            <Link to="/patient/summary" className="item active">
              <Icon icon="lucide:user" />
              <span>Patient Summary</span>
            </Link>
            <Link to="/labs" className="item">
              <Icon icon="lucide:flask-conical" />
              <span>Labs</span>
            </Link>
            <Link to="/pharmacy" className="item">
              <Icon icon="lucide:pill" />
              <span>Pharmacy</span>
            </Link>
            <Link to="/billing" className="item">
              <Icon icon="lucide:wallet" />
              <span>Billing & Claims</span>
            </Link>
          </div>
          <div className="group">
            <div className="label">Operations</div>
            <Link to="/referrals" className="item">
              <Icon icon="lucide:users" />
              <span>Referrals</span>
            </Link>
            <Link to="/consent" className="item">
              <Icon icon="lucide:shield-check" />
              <span>Consent & Privacy</span>
            </Link>
            <Link to="/admin" className="item">
              <Icon icon="lucide:server" />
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

      <div className="main">
        <div className="topbar">
          <div className="search">
            <Search size={18} />
            <div className="field">Search by NIN, Phone, or HIE ID</div>
          </div>
          <div className="actions">
            <div className="badge">v2.4.1</div>
            <button className="btn">
              <Bell size={18} /> Alerts
            </button>
            <button className="btn">
              <LogOut size={18} /> Logout
            </button>
          </div>
        </div>

        <div className="content">
          <div className="col left">
            <div className="panel">
              <div className="section-header">
                <div className="title">
                  <User size={18} /> Patient Summary
                </div>
                <div className="actions">
                  <button className="btn">
                    <Send size={16} /> Send Referral
                  </button>
                  <button className="btn">
                    <FileText size={16} /> Discharge Summary
                  </button>
                  <button className="btn">
                    <Lock size={16} /> Update Consent
                  </button>
                </div>
              </div>
              <div className="summary-header">
                <img
                  src="https://app.banani.co/avatar2.jpg"
                  alt="patient"
                  className="avatar-lg"
                />
                <div className="summary-main">
                  <div className="summary-id">Sarah K • HIE-932510</div>
                  <div className="summary-meta">
                    Female • 34 years • Mulago National Referral
                  </div>
                  <div className="summary-row">
                    <div className="summary-card">
                      <div className="metric">NIN</div>
                      <div style={{ fontSize: '15px', fontWeight: 500 }}>CM12345678</div>
                    </div>
                    <div className="summary-card">
                      <div className="metric">Phone</div>
                      <div style={{ fontSize: '15px', fontWeight: 500 }}>+256 700 123456</div>
                    </div>
                    <div className="summary-card">
                      <div className="metric">Primary condition</div>
                      <div style={{ fontSize: '15px', fontWeight: 500 }}>Hypertension</div>
                    </div>
                  </div>
                  <div className="tag-row">
                    <div className="status-pill warn">Allergy: Penicillin</div>
                    <div className="status-pill">Chronic: Diabetes</div>
                    <div className="status-pill success">Consent: Active</div>
                  </div>
                </div>
              </div>
              <div className="tabs">
                {tabs.map(tab => (
                  <div 
                    key={tab}
                    className={`tab ${activeTab === tab ? 'active' : ''}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab}
                  </div>
                ))}
              </div>
              <div className="timeline">
                {events.map(event => (
                  <div className="event" key={event.id}>
                    <div className="dot"></div>
                    <div className="body">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ fontWeight: 600 }}>{event.title}</div>
                        {event.status ? (
                          <StatusPill status={event.status} />
                        ) : (
                          <div className="note">{event.date}</div>
                        )}
                      </div>
                      <div className="note">{event.details}</div>
                      {event.treatment && <div className="note">{event.treatment}</div>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="panel">
              <div className="section-header">
                <div className="title">
                  <FileText size={18} /> Clinical Overview
                </div>
              </div>
              <div className="grid-two">
                <div>
                  <div className="mini-header">
                    <span>Referrals (past 12 months)</span>
                    <span className="badge">{referrals.length}</span>
                  </div>
                  <div className="list" style={{ padding: 0, gap: '6px' }}>
                    {referrals.map(item => (
                      <div className="list-row" key={item.id}>
                        <div>{item.name}</div>
                        <StatusPill status={item.status} />
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="mini-header">
                    <span>Key diseases / conditions</span>
                    <span className="badge">Chronic</span>
                  </div>
                  <div className="pill-group">
                    {conditions.map((condition, index) => (
                      <div className="pill" key={index}>{condition}</div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="grid-two">
                <div>
                  <div className="mini-header">
                    <span>Prescriptions</span>
                    <span className="badge">Active: {prescriptions.length}</span>
                  </div>
                  <div className="list" style={{ padding: 0, gap: '6px' }}>
                    {prescriptions.map(item => (
                      <div className="list-row" key={item.id}>
                        <div>{item.name}</div>
                        <StatusPill status={item.status} />
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="mini-header">
                    <span>Lab tests</span>
                    <span className="badge">Last 6 months</span>
                  </div>
                  <div className="list" style={{ padding: 0, gap: '6px' }}>
                    {labTests.map(item => (
                      <div className="list-row" key={item.id}>
                        <div>{item.name}</div>
                        <StatusPill status={item.status} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col right">
            <div className="panel">
              <div className="section-header">
                <div className="title">
                  <FlaskConical size={18} /> Labs & Imaging
                </div>
              </div>
              <div className="list">
                {labsAndImaging.map(item => (
                  <div className="list-row" key={item.id}>
                    <div>{item.name}</div>
                    <StatusPill status={item.status} />
                  </div>
                ))}
              </div>
            </div>
            <div className="panel">
              <div className="section-header">
                <div className="title">
                  <Pill size={18} /> Pharmacy History
                </div>
              </div>
              <div className="list">
                {pharmacyHistory.map(item => (
                  <div className="list-row" key={item.id}>
                    <div>
                      <div>{item.name}</div>
                      {item.detail && <div className="note">{item.detail}</div>}
                    </div>
                    {item.status && <StatusPill status={item.status} />}
                  </div>
                ))}
              </div>
            </div>
            <div className="panel">
              <div className="section-header">
                <div className="title">
                  <Wallet size={18} /> Billing & Claims
                </div>
              </div>
              <div className="list">
                {billingClaims.map(item => (
                  <div className="list-row" key={item.id}>
                    <div>{item.name}</div>
                    <StatusPill status={item.status} />
                  </div>
                ))}
              </div>
            </div>
            <div className="panel">
              <div className="section-header">
                <div className="title">
                  <Activity size={18} /> Risk & Safety
                </div>
              </div>
              <div className="list">
                {riskSafety.map(item => (
                  <div className="list-row" key={item.id}>
                    <div>{item.name}</div>
                    <StatusPill status={item.status} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="footer">
          <div>Uganda Health Information Exchange • Secure & compliant • 2025</div>
          <div>Build: 2.4.1 • Uptime: 99.98%</div>
        </div>
      </div>
    </div>
  );
};

export default PatientSummary;