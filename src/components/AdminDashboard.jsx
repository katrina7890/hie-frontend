import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  LayoutDashboard, User, FlaskConical, Pill, Wallet, Users, 
  ShieldCheck, Server, Bell, Plus, Search, Activity, RefreshCw, 
  Users as UsersIcon, Building2, ShieldAlert, ListTree, GitBranch, Info,
  Download, Check, Boxes, Braces, Lock, ChevronDown, Bell as BellIcon
} from 'lucide-react';
import NewUserForm from './admin/NewUserForm';
import AddFacilityForm from './admin/AddFacilityForm';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [showNewUserForm, setShowNewUserForm] = useState(false);
  const [showAddFacilityForm, setShowAddFacilityForm] = useState(false);
  const [users, setUsers] = useState([
    { id: 1, name: 'Dr. A. Namusoke • HIE-20031', role: 'Clinician', status: 'success', statusText: 'Active' },
    { id: 2, name: 'M. Ssewagudde • HIE-10444', role: 'Billing', status: '', statusText: 'Pending' },
    { id: 3, name: 'R. Kato • HIE-88321', role: 'Lab', status: 'success', statusText: 'Active' },
    { id: 4, name: 'A. Nandutu • HIE-77812', role: 'Admin', status: 'warn', statusText: 'Suspended' },
  ]);
  
  const [facilities, setFacilities] = useState([
    { id: 'FAC-10001', name: 'Mulago National Referral Hospital', type: 'Hospital', status: 'Active', systems: ['OpenHIM', 'FHIR', 'EMR'] },
    { id: 'FAC-10002', name: 'Case Medical Centre', type: 'Clinic', status: 'Active', systems: ['FHIR'] },
    { id: 'FAC-10003', name: 'Test & Fly Laboratory', type: 'Laboratory', status: 'Active', systems: ['LIMS'] },
    { id: 'FAC-10004', name: 'City Pharmacy', type: 'Pharmacy', status: 'Pending', systems: ['eRx'] },
  ]);

  const handleAddUser = (newUser) => {
    // In a real app, this would be an API call
    const newUserEntry = {
      id: users.length + 1,
      name: `${newUser.firstName} ${newUser.lastName} • HIE-${Math.floor(10000 + Math.random() * 90000)}`,
      role: newUser.role.charAt(0).toUpperCase() + newUser.role.slice(1),
      status: 'success',
      statusText: 'Active'
    };
    
    setUsers([...users, newUserEntry]);
    setShowNewUserForm(false);
  };
  
  const handleAddFacility = (newFacility) => {
    // In a real app, this would be an API call
    const newFacilityEntry = {
      id: newFacility.id,
      name: newFacility.name,
      type: newFacility.type,
      status: newFacility.status.charAt(0).toUpperCase() + newFacility.status.slice(1),
      systems: newFacility.linkedSystems.map(sys => {
        const system = systemTypes.find(s => s.id === sys);
        return system ? system.name : sys;
      })
    };
    
    setFacilities([...facilities, newFacilityEntry]);
    setShowAddFacilityForm(false);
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
            <Link to="/admin" className="item active">
              <Server size={18} />
              <span>Admin / IT</span>
            </Link>
          </div>
        </div>
        <div className="user">
          <img src="https://app.banani.co/avatar2.jpg" alt="user" />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '13px', fontWeight: '600' }}>Admin: J. Okello</div>
            <div className="note">MoH - Health IT</div>
          </div>
          <div className="badge">Online</div>
        </div>
      </div>

      {/* Main Content */}
      <div className="main">
        <div className="topbar">
          <div className="search">
            <Search size={18} />
            <div className="field">Search users, facilities, or logs</div>
          </div>
          <div className="actions">
            <div className="badge">System: Healthy</div>
            <button className="btn">
              <BellIcon size={18} /> <span>Alerts</span>
            </button>
          </div>
        </div>

        <div className="content">
          {/* System Health Panel */}
          <div className="panel">
            <div className="section-header">
              <div className="title">
                <Activity size={18} /> System Health
              </div>
              <div className="actions">
                <button className="btn">
                  <RefreshCw size={16} /> Refresh
                </button>
              </div>
            </div>
            <div className="kpis">
              <div className="kpi">
                <div className="label">API Uptime (24h)</div>
                <div className="value">99.96%</div>
                <div className="mini">Core FHIR API</div>
              </div>
              <div className="kpi">
                <div className="label">Message Queue</div>
                <div className="value">Normal</div>
                <div className="mini">42 pending • 1 DLQ</div>
              </div>
              <div className="kpi">
                <div className="label">Integrations</div>
                <div className="value">12/13 OK</div>
                <div className="mini">1 degraded</div>
              </div>
              <div className="kpi">
                <div className="label">Avg Latency</div>
                <div className="value">182 ms</div>
                <div className="mini">P95 420 ms</div>
              </div>
            </div>
          </div>

          {/* User Management and Facility Registry */}
          <div className="grid">
            {/* User Management */}
            <div className="panel">
              <div className="section-header">
                <div className="title">
                  <UsersIcon size={18} /> User & Role Management
                </div>
                <div className="actions">
                  <button 
                    className="btn primary"
                    onClick={() => setShowNewUserForm(true)}
                  >
                    <Plus size={16} /> New User
                  </button>
                </div>
              </div>
              <div className="stack">
                <div className="two-col">
                  <div>
                    <div className="label">Filter</div>
                    <div className="input">Search name, email, or HIE ID</div>
                  </div>
                  <div>
                    <div className="label">Role</div>
                    <div className="input">
                      Any <ChevronDown size={14} />
                    </div>
                  </div>
                </div>
                <div className="table">
                  <div className="table-head">
                    <div>User</div>
                    <div>Role</div>
                    <div>Status</div>
                    <div>Actions</div>
                  </div>
                  {users.map((user) => (
                    <div className="table-row" key={user.id}>
                      <div>{user.name}</div>
                      <div><span className="pill">{user.role}</span></div>
                      <div><span className={`status-pill ${user.status}`}>{user.statusText}</span></div>
                      <div><button className="btn">Manage</button></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Facility Registry */}
            <div className="panel">
              <div className="section-header">
                <div className="title">
                  <Building2 size={18} /> Facility Registry
                </div>
                <div className="actions">
                  <button 
                    className="btn primary"
                    onClick={() => setShowAddFacilityForm(true)}
                  >
                    <Plus size={16} /> Add Facility
                  </button>
                </div>
              </div>
              <div className="table">
                <div className="table-head">
                  <div>Facility</div>
                  <div>Type</div>
                  <div>Linked Systems</div>
                  <div>Status</div>
                </div>
                {facilities.map((facility) => (
                  <div className="table-row" key={facility.id}>
                    <div>{facility.name}</div>
                    <div>{facility.type}</div>
                    <div className="systems">
                      {facility.systems.map((sys, i) => (
                        <span key={i} className="pill">{sys}</span>
                      ))}
                    </div>
                    <div><span className={`status-pill ${facility.status}`}>{facility.statusText}</span></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Security Alerts and Audit Logs */}
          <div className="grid">
            {/* Security Alerts */}
            <div className="panel">
              <div className="section-header">
                <div className="title">
                  <ShieldAlert size={18} /> Security Alerts
                </div>
                <div className="actions">
                  <button className="btn">
                    <Check size={16} /> Acknowledge All
                  </button>
                </div>
              </div>
              <div className="list">
                {[
                  { text: 'Multiple failed logins • 5 attempts • HIE-10444', status: 'danger' },
                  { text: 'New device sign-in • Dr. A. Namusoke • Kampala', status: 'warn' },
                  { text: 'Expired API token • Walimu LIMS integration', status: 'warn' },
                ].map((alert, index) => (
                  <div className="list-row" key={index}>
                    <div>{alert.text}</div>
                    <span className={`status-pill ${alert.status}`}>
                      {alert.status === 'danger' ? 'Critical' : 'Review'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Audit Logs */}
            <div className="panel">
              <div className="section-header">
                <div className="title">
                  <ListTree size={18} /> Audit Logs
                </div>
                <div className="actions">
                  <button className="btn">
                    <Download size={16} /> Export
                  </button>
                </div>
              </div>
              <div className="stack">
                <div className="two-col">
                  <div>
                    <div className="label">Time range</div>
                    <div className="input">Last 24 hours</div>
                  </div>
                  <div>
                    <div className="label">Filter</div>
                    <div className="input">User, module, or action</div>
                  </div>
                </div>
                <div className="list">
                  {[
                    '2025-10-03 14:12 • Consent granted • Patient HIE-932510',
                    '2025-10-03 13:41 • FHIR update • Observation added',
                    '2025-10-03 12:05 • Claim submitted • CLM-2025-1145',
                  ].map((log, index) => (
                    <div className="list-row" key={index}>
                      <div>{log}</div>
                      <div className="pill">
                        {log.includes('Consent') ? 'Consent' : 
                         log.includes('FHIR') ? 'FHIR' : 'Claims'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Data Flow */}
          <div className="panel">
            <div className="section-header">
              <div className="title">
                <GitBranch size={18} /> Data Flow
              </div>
              <div className="actions">
                <button className="btn">
                  <Info size={16} /> Details
                </button>
              </div>
            </div>
            <div className="flow">
              <div className="flow-legend">
                <span className="pill">OK</span>
                <span className="pill warn">Degraded</span>
                <span className="pill danger">Down</span>
              </div>
              <div className="flow-rail">
                <div className="node">
                  <Boxes size={16} /> OpenHIM
                </div>
                <div className="arrow"></div>
                <div className="node">
                  <Braces size={16} /> FHIR
                </div>
                <div className="arrow"></div>
                <div className="node">
                  <Lock size={16} /> Audit/Consent
                </div>
                <div className="arrow"></div>
                <div className="node">
                  <Wallet size={16} /> Claims
                </div>
              </div>
              <div className="mini">
                Routing: OpenHIM → FHIR → Audit/Consent modules → Downstream (Claims, Labs, Pharmacy)
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* New User Modal */}
      {showNewUserForm && (
        <NewUserForm 
          onClose={() => setShowNewUserForm(false)}
          onSave={handleAddUser}
        />
      )}
      
      {/* Add Facility Modal */}
      {showAddFacilityForm && (
        <AddFacilityForm
          onClose={() => setShowAddFacilityForm(false)}
          onSave={handleAddFacility}
        />
      )}
    </div>
  );
};

export default AdminDashboard;
