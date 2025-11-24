import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  LayoutDashboard, FileText, User, FlaskConical, Pill, Wallet, Users, 
  ShieldCheck, Server, Bell, LogOut, Search, Edit3, Plus, Save, Download, Check, Filter
} from 'lucide-react';
import { Icon } from '@iconify/react';
import './Certificates.css';

const Certificates = () => {
  const [activeTab, setActiveTab] = useState('Birth certificate');
  const [certificates, setCertificates] = useState([
    {
      id: 1,
      name: 'Baby of Sarah K • HIE-932510',
      type: 'Birth certificate',
      status: 'Valid',
      statusType: 'success',
      details: 'Birth certificate • Issued • Mulago National Referral',
      tags: ['Birth • Facility delivery', 'Certificate ID: BC-2025-0012'],
      date: '03 Oct 2025'
    },
    // ... other certificate items
  ]);

  const StatusPill = ({ status, type = 'default' }) => (
    <div className={`status-pill ${type}`}>
      {status}
    </div>
  );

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
              Clinician
            </Link>
            <Link to="/certificates" className="item active">
              <FileText size={18} />
              Certificates
            </Link>
            <Link to="/patient/summary" className="item">
              <User size={18} />
              Patient Summary
            </Link>
            <Link to="/labs" className="item">
              <FlaskConical size={18} />
              Labs
            </Link>
            <Link to="/pharmacy" className="item">
              <Pill size={18} />
              Pharmacy
            </Link>
            <Link to="/billing" className="item">
              <Wallet size={18} />
              Billing & Claims
            </Link>
          </div>
          <div className="group">
            <div className="label">Operations</div>
            <Link to="/referrals" className="item">
              <Users size={18} />
              Referrals
            </Link>
            <Link to="/consent" className="item">
              <ShieldCheck size={18} />
              Consent & Privacy
            </Link>
            <Link to="/admin" className="item">
              <Server size={18} />
              Admin / IT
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
            <div className="field">Search patients or certificates by NIN, phone, or HIE ID</div>
          </div>
          <div className="actions">
            <div className="badge">v2.4.1</div>
            <div className="btn">
              <Bell size={18} /> Alerts
            </div>
            <div className="btn">
              <LogOut size={18} /> Logout
            </div>
          </div>
        </div>

        <div className="content">
          {/* Left Column */}
          <div className="col left">
            <div className="panel">
              <div className="section-header">
                <div className="title">
                  <FileText size={18} />
                  Certificates & notes
                </div>
                <div className="actions">
                  <div className="btn ghost">
                    <Filter size={16} /> Filters
                  </div>
                </div>
              </div>
              <div className="encounters-filters">
                <div className="encounters-search">
                  <div className="input-like">
                    Search by patient name, HIE ID or certificate ID
                  </div>
                </div>
                <div className="filter-chips">
                  <div className="pill">All</div>
                  <div className="pill">Birth</div>
                  <div className="pill">Death</div>
                  <div className="pill">Sick notes</div>
                  <div className="pill">Antenatal</div>
                  <div className="pill">Medical reports</div>
                  <div className="pill">Last 30 days</div>
                </div>
              </div>
              <div className="patient-list">
                {certificates.map(cert => (
                  <div key={cert.id} className="patient-item">
                    <div className="patient-item-header">
                      <div>
                        <div className="patient-name">{cert.name}</div>
                        <div className="patient-meta">{cert.details}</div>
                      </div>
                      <StatusPill status={cert.status} type={cert.statusType} />
                    </div>
                    <div className="patient-tags">
                      {cert.tags.map((tag, i) => (
                        <div key={i} className="pill">{tag}</div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="col right">
            <div className="panel">
              <div className="section-header">
                <div className="title">
                  <Edit3 size={18} />
                  Issue certificate
                </div>
                <div className="actions">
                  <div className="btn">
                    <Plus size={18} /> New request
                  </div>
                </div>
              </div>
              
              {/* Certificate Form */}
              <div className="summary-header">
                <img
                  src="https://app.banani.co/avatar2.jpg"
                  alt="patient"
                  className="avatar-lg"
                />
                <div className="summary-main">
                  <div className="summary-id">Baby of Sarah K • HIE-932510</div>
                  <div className="summary-meta">
                    Mother: Sarah K • Female • 34 years • Mulago National Referral • NIN: CM12345678
                  </div>
                  <div className="summary-row">
                    <div className="summary-card">
                      <div className="metric">Selected type</div>
                      <div style={{ fontSize: '15px', fontWeight: '500' }}>Birth certificate</div>
                    </div>
                    <div className="summary-card">
                      <div className="metric">Status</div>
                      <div style={{ fontSize: '15px', fontWeight: '500' }}>Draft • Not yet submitted</div>
                    </div>
                    <div className="summary-card">
                      <div className="metric">Facility</div>
                      <div style={{ fontSize: '15px', fontWeight: '500' }}>Mulago National Referral</div>
                    </div>
                  </div>
                  <div className="tag-row">
                    <div className="status-pill success">Consent: Active</div>
                    <div className="status-pill">Child not yet registered in national ID</div>
                  </div>
                </div>
              </div>

              {/* Tabs */}
              <div className="tabs">
                {['Birth certificate', 'Death certificate', 'Sick note', 'Antenatal care', 'Medical report'].map(tab => (
                  <div 
                    key={tab}
                    className={`tab ${activeTab === tab ? 'active' : ''}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab}
                  </div>
                ))}
              </div>

              {/* Form Content */}
              <div className="form-grid">
                {/* Child Details */}
                <div className="form-block">
                  <div className="mini-header">
                    <span>Child details</span>
                    <span className="section-subtitle">As recorded at birth</span>
                  </div>
                  <div className="field-row">
                    <div className="field-label">Child name</div>
                    <div className="field-input">
                      Baby of Sarah (to be updated when name is known)
                    </div>
                  </div>
                  <div className="field-inline">
                    <div className="field-row">
                      <div className="field-label">Sex</div>
                      <div className="field-input">Female</div>
                    </div>
                    <div className="field-row">
                      <div className="field-label">Date & time of birth</div>
                      <div className="field-input">03 Oct 2025 • 08:42</div>
                    </div>
                  </div>
                  <div className="field-inline">
                    <div className="field-row">
                      <div className="field-label">Birth weight (kg)</div>
                      <div className="field-input">3.4</div>
                    </div>
                    <div className="field-row">
                      <div className="field-label">APGAR score</div>
                      <div className="field-input">8 at 1 min • 9 at 5 min</div>
                    </div>
                  </div>
                  <div className="field-row">
                    <div className="field-label">Place of birth</div>
                    <div className="field-input">
                      Labour ward • Mulago National Referral Hospital
                    </div>
                  </div>
                </div>

                {/* Parent/Guardian Details */}
                <div className="form-block">
                  <div className="mini-header">
                    <span>Parent / guardian details</span>
                    <span className="section-subtitle">Mother and optional father</span>
                  </div>
                  <div className="field-row">
                    <div className="field-label">Mother's full name</div>
                    <div className="field-input">Sarah K • NIN: CM12345678</div>
                  </div>
                  <div className="field-inline">
                    <div className="field-row">
                      <div className="field-label">Mother's age</div>
                      <div className="field-input">34 years</div>
                    </div>
                    <div className="field-row">
                      <div className="field-label">Marital status</div>
                      <div className="field-input">Married</div>
                    </div>
                  </div>
                  <div className="field-row">
                    <div className="field-label">Father's name (optional)</div>
                    <div className="field-input">Not provided</div>
                  </div>
                  <div className="field-row">
                    <div className="field-label">Residence / address</div>
                    <div className="field-input">
                      Kawempe Division, Kampala • Phone: +256 7XX XXX XXX
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid-two" style={{ paddingTop: 0 }}>
                {/* Clinical Summary */}
                <div className="encounter-block">
                  <div className="encounter-block-title">
                    <span>Clinical summary</span>
                    <span className="section-subtitle">For official use only</span>
                  </div>
                  <div className="encounter-items">
                    <div className="field-row">
                      <div className="field-label">Pregnancy & labour notes</div>
                      <div className="textarea-like">
                        Normal vaginal delivery at 39 weeks • No major
                        complications • Mother stable post-delivery.
                      </div>
                    </div>
                    <div className="field-row">
                      <div className="field-label">Any congenital abnormalities</div>
                      <div className="field-input">None observed at birth</div>
                    </div>
                    <div className="field-row">
                      <div className="field-label">Additional remarks (optional)</div>
                      <div className="textarea-like">
                        To be completed if any issues are identified during
                        postnatal follow-up.
                      </div>
                    </div>
                  </div>
                </div>

                {/* Issuer & Certification */}
                <div className="encounter-block">
                  <div className="encounter-block-title">
                    <span>Issuer & certification</span>
                    <span className="section-subtitle">Doctor / midwife</span>
                  </div>
                  <div className="encounter-items">
                    <div className="field-row">
                      <div className="field-label">Issuing officer</div>
                      <div className="field-input">
                        Dr. A. Namusoke • Registration No: UMC-45231
                      </div>
                    </div>
                    <div className="field-inline">
                      <div className="field-row">
                        <div className="field-label">Date of issue</div>
                        <div className="field-input">03 Oct 2025</div>
                      </div>
                      <div className="field-row">
                        <div className="field-label">Certificate ID</div>
                        <div className="field-input">
                          BC-2025-0012 (auto-generated)
                        </div>
                      </div>
                    </div>
                    <div className="field-row">
                      <div className="field-label">Declaration</div>
                      <div className="textarea-like">
                        I certify that the above information is true and based
                        on records kept at Mulago National Referral Hospital.
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form Footer */}
              <div className="form-footer">
                <div className="helper-text">
                  Certificates issued here are synchronized with the national
                  Health Information Exchange. Ensure all mandatory fields are
                  complete before submission.
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <div className="btn ghost">
                    <Save size={16} /> Save draft
                  </div>
                  <div className="btn">
                    <Download size={16} /> Preview PDF
                  </div>
                  <div className="btn primary">
                    <Check size={16} /> Submit & issue
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="footer">
          <div>
            Uganda Health Information Exchange • Secure & compliant • © 2025
          </div>
          <div>Build: 2.4.1 • Uptime: 99.98%</div>
        </div>
      </div>
    </div>
  );
};

export default Certificates;