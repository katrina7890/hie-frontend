import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  LayoutDashboard, User, FlaskConical, Pill, Wallet, Users, 
  ShieldCheck, Server, Bell, Search, Check, Download, Eye, Flag, Info, Send
} from 'lucide-react';
import './Pharmacy.css';

const Pharmacy = () => {
  const [activeTab, setActiveTab] = useState('active');
  const [selectedPrescriptions, setSelectedPrescriptions] = useState([]);

  const prescriptions = [
    {
      id: 1,
      name: 'AmLODIPine 10 mg',
      dosage: '1 tablet • Once daily',
      lastDispensed: '25 Sep 2025 • 30 days',
      refillStatus: 'due-soon',
      refillText: 'Due in 5 days',
      flags: [],
      patient: 'N. Achen',
      token: 'RX-2025-1134',
      dueDate: 'Due today'
    },
    {
      id: 2,
      name: 'Diazepam 5 mg',
      dosage: '1 tablet • At night',
      lastDispensed: '15 Sep 2025 • 14 days',
      refillStatus: 'overdue',
      refillText: 'Overdue • 6 days',
      flags: ['High abuse risk'],
      patient: 'N. Achen',
      token: 'RX-2025-1135',
      dueDate: 'In 2 days'
    },
    {
      id: 3,
      name: 'Tramadol 50 mg',
      dosage: '1 capsule • Every 8 hrs',
      lastDispensed: '01 Sep 2025 • 7 days',
      refillStatus: 'overdue',
      refillText: 'Overdue • 21 days',
      flags: ['Multiple prescribers'],
      patient: 'N. Achen',
      token: 'RX-2025-1136',
      dueDate: 'Overdue 3 days'
    },
    {
      id: 4,
      name: 'Metformin 500 mg',
      dosage: '1 tablet • Twice daily',
      lastDispensed: '03 Oct 2025 • 30 days',
      refillStatus: 'sufficient',
      refillText: 'Sufficient • 27 days',
      flags: ['Chronic therapy'],
      patient: 'N. Achen',
      token: 'RX-2025-1137',
      dueDate: 'In 2 days'
    }
  ];

  const refillQueue = [
    { id: 1, patient: 'N. Achen', medicine: 'Metformin 500 mg', token: 'RX-2025-1134', dueDate: 'Due today', status: 'due-soon' },
    { id: 2, patient: 'P. Okot', medicine: 'Salbutamol inhaler', token: 'RX-2025-1135', dueDate: 'In 2 days', status: 'upcoming' },
    { id: 3, patient: 'J. Namuli', medicine: 'Enalapril 5 mg', token: 'RX-2025-1136', dueDate: 'Overdue 3 days', status: 'overdue' }
  ];

  const alerts = [
    {
      id: 1,
      title: 'Possible benzodiazepine overuse',
      description: 'Patient: N. Achen • Drug: Diazepam 5 mg • 3 refills in 30 days • 2 facilities',
      status: 'warn',
      statusText: 'Review'
    },
    {
      id: 2,
      title: 'Opioid-seeking behavior suspected',
      description: 'Patient: K. Ssemanda • Drug: Tramadol 50 mg • Overlapping prescriptions',
      status: 'danger',
      statusText: 'High risk'
    },
    {
      id: 3,
      title: 'Unusual high-dose combination',
      description: 'Patient: A. Mbabazi • Diazepam + Codeine • Same prescriber, 7 days apart',
      status: 'warn',
      statusText: 'Review'
    }
  ];

  const togglePrescriptionSelection = (id) => {
    setSelectedPrescriptions(prev => 
      prev.includes(id) 
        ? prev.filter(prescriptionId => prescriptionId !== id)
        : [...prev, id]
    );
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
            <Link to="/" className="item">
              <LayoutDashboard size={18} />
              <span>Clinician</span>
            </Link>
            <Link to="/patient" className="item">
              <User size={18} />
              <span>Patient Summary</span>
            </Link>
            <Link to="/labs" className="item">
              <FlaskConical size={18} />
              <span>Labs</span>
            </Link>
            <Link to="/pharmacy" className="item active">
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
          <img src="https://app.banani.co/avatar2.jpg" alt="user" />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '13px', fontWeight: '600' }}>Pharmacist: L. Atwine</div>
            <div className="mini">Mulago National Referral</div>
          </div>
          <div className="badge">On duty</div>
        </div>
      </div>

      {/* Main Content */}
      <div className="main">
        {/* Topbar */}
        <div className="topbar">
          <div className="search">
            <Search size={18} />
            <div className="field">Search patients or prescriptions</div>
          </div>
          <div className="actions">
            <div className="badge">Queue: 8 refills</div>
            <div className="btn">
              <Bell size={16} /> Alerts
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="content">
          {/* First Row */}
          <div className="grid">
            {/* Patient Prescriptions */}
            <div className="panel">
              <div className="section-header">
                <div className="title">
                  <Pill size={18} /> Patient Prescriptions
                </div>
                <div className="actions">
                  <div className="btn">
                    <Users size={16} /> Switch patient
                  </div>
                </div>
              </div>
              <div className="stack">
                <div className="patient-summary">
                  <div className="patient-main">
                    <div className="patient-name">
                      Patient: N. Achen • HIE-932510
                    </div>
                    <div className="patient-meta">
                      Female • 34 yrs • Facility: Mulago National Referral
                    </div>
                    <div className="patient-meta">
                      Allergies: Penicillin • Last visit: 03 Oct 2025
                    </div>
                  </div>
                  <div>
                    <div className="label">Consent</div>
                    <div className="status-pill success">Share meds history</div>
                  </div>
                </div>
                
                <div className="tabs">
                  <div 
                    className={`tab ${activeTab === 'active' ? 'active' : ''}`}
                    onClick={() => setActiveTab('active')}
                  >
                    Active prescriptions
                  </div>
                  <div 
                    className={`tab ${activeTab === 'history' ? 'active' : ''}`}
                    onClick={() => setActiveTab('history')}
                  >
                    History (12 months)
                  </div>
                </div>

                <div className="table">
                  <div className="table-head">
                    <div>Medicine</div>
                    <div>Dosage</div>
                    <div>Last dispensed</div>
                    <div>Refill status</div>
                    <div>Safety flags</div>
                  </div>
                  {prescriptions.map((prescription) => (
                    <div key={prescription.id} className="table-row">
                      <div>{prescription.name}</div>
                      <div>{prescription.dosage}</div>
                      <div>{prescription.lastDispensed}</div>
                      <div>
                        <span className={`refill-pill ${prescription.refillStatus}`}>
                          {prescription.refillText}
                        </span>
                      </div>
                      <div>
                        {prescription.flags.length > 0 ? (
                          <span className="flag-pill">{prescription.flags[0]}</span>
                        ) : (
                          <span className="pill">None</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="note">
                  Past prescriptions and refill status are based on dispenses
                  recorded across linked facilities and pharmacies.
                </div>
              </div>
            </div>

            {/* Refill Queue */}
            <div className="panel">
              <div className="section-header">
                <div className="title">
                  <Check size={18} /> Refill Queue
                </div>
                <div className="actions">
                  <div className="btn primary">
                    <Check size={16} /> Mark as dispensed
                  </div>
                </div>
              </div>
              <div className="list">
                {refillQueue.map((item) => (
                  <div key={item.id} className="list-row">
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: '500' }}>
                        {item.patient} • {item.medicine}
                      </div>
                      <div className="mini">Token: {item.token} • {item.dueDate}</div>
                    </div>
                    <div className={`refill-pill ${item.status}`}>
                      {item.status === 'due-soon' ? 'Due today' : 
                       item.status === 'overdue' ? 'Overdue' : 'Upcoming'}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Second Row */}
          <div className="grid">
            {/* Suspicious Prescription Alerts */}
            <div className="panel">
              <div className="section-header">
                <div className="title">
                  <ShieldCheck size={18} /> Suspicious Prescription Alerts
                </div>
                <div className="actions">
                  <div className="btn">
                    <Download size={16} /> Export report
                  </div>
                </div>
              </div>
              <div className="stack">
                {alerts.map((alert) => (
                  <div key={alert.id} className="list-row">
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: '500' }}>
                        {alert.title}
                      </div>
                      <div className="mini">{alert.description}</div>
                    </div>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                      <span className={`status-pill ${alert.status}`}>
                        {alert.statusText}
                      </span>
                      <div className="btn">
                        <Eye size={16} /> View history
                      </div>
                      {alert.status === 'danger' && (
                        <div className="btn">
                          <Flag size={16} /> Flag patient
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Report Suspected Drug Abuse */}
            <div className="panel">
              <div className="section-header">
                <div className="title">
                  <Info size={18} /> Report Suspected Drug Abuse
                </div>
                <div className="actions">
                  <div className="btn ghost">
                    <Info size={16} /> Policy
                  </div>
                </div>
              </div>
              <div className="stack">
                <div className="two-col">
                  <div>
                    <div className="label">Patient / ID</div>
                    <div className="input">Select patient or enter HIE ID</div>
                  </div>
                  <div>
                    <div className="label">Reason</div>
                    <div className="input">
                      Overuse • Multiple prescribers • Forged prescription • Other
                    </div>
                  </div>
                </div>
                <div>
                  <div className="label">Summary</div>
                  <div className="input">
                    Briefly describe the concern to the pharmacovigilance team
                  </div>
                </div>
                <div>
                  <div className="label">Linked prescriptions</div>
                  <div className="input">
                    Choose one or more prescriptions to attach to this report
                  </div>
                </div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div className="mini">
                    Reports are sent to the national pharmacovigilance team
                    and logged in the HIE audit trail.
                  </div>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <div className="btn ghost">
                      Save draft
                    </div>
                    <div className="btn primary">
                      <Send size={16} /> Submit report
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pharmacy;
