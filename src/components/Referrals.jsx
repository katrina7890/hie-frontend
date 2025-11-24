import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Referrals.css';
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
  Plus,
  Edit2,
  ChevronLeft,
  ChevronRight,
  FileText,
  Download
} from 'lucide-react';
import NewReferralForm from './referral/NewReferralForm';

const Referrals = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('referrals');
  const [showNewReferralForm, setShowNewReferralForm] = useState(false);
  
  // Mock data for referrals
  const [referrals, setReferrals] = useState([
    {
      id: 1,
      patient: 'John Doe',
      facility: 'Mulago Hospital',
      department: 'Cardiology',
      date: '2023-11-20',
      status: 'Pending',
      priority: 'High'
    },
    {
      id: 2,
      patient: 'Jane Smith',
      facility: 'Case Hospital',
      department: 'Neurology',
      date: '2023-11-18',
      status: 'In Progress',
      priority: 'Medium'
    },
    {
      id: 3,
      patient: 'Robert Johnson',
      facility: 'Nakasero Hospital',
      department: 'Orthopedics',
      date: '2023-11-15',
      status: 'Completed',
      priority: 'Low'
    }
  ]);
  
  const handleStatusChange = (id, newStatus) => {
    setReferrals(referrals.map(ref => 
      ref.id === id ? { ...ref, status: newStatus } : ref
    ));
  };

  // Function to handle navigation back to labs
  const handleLabsClick = (e) => {
    e.preventDefault();
    navigate('/labs');
  };

  return (
    <div className="app">
      {/* Sidebar - Similar to Labs but with active state on Referrals */}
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
            <Link to="/labs" className="item" onClick={handleLabsClick}>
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
              <Users size={18} />
              <span>Referrals</span>
            </div>
            <div className="item">
              <ShieldCheck size={18} />
              <span>Consent & Privacy</span>
            </div>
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
            <div className="field">Search facilities, districts, specialties</div>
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
              <div className="title">Referrals</div>
              <div className="actions">
                <button className="btn">
                  <Download size={16} /> <span>Export</span>
                </button>
                <button 
                  className="action-btn"
                  onClick={() => setShowNewReferralForm(true)}
                >
                  <Plus size={16} />
                  <span>New Referral</span>
                </button>
              </div>
            </div>
            {showNewReferralForm ? (
              <NewReferralForm onClose={() => setShowNewReferralForm(false)} />
            ) : (
              <div className="referrals-container">
                <div className="referrals-header">
                  <h3>Recent Referrals</h3>
                  <div className="filters">
                    <div className="search-box">
                      <Search size={16} />
                      <input type="text" placeholder="Search referrals..." />
                    </div>
                    <select className="status-filter">
                      <option value="">All Status</option>
                      <option value="pending">Pending</option>
                      <option value="in-progress">In Progress</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>
                </div>
                
                <div className="referrals-table-container">
                  <table className="referrals-table">
                    <thead>
                      <tr>
                        <th>Patient</th>
                        <th>Facility</th>
                        <th>Department</th>
                        <th>Date</th>
                        <th>Priority</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {referrals.map((referral) => (
                        <tr key={referral.id}>
                          <td>
                            <div className="patient-info">
                              <User size={16} />
                              <span>{referral.patient}</span>
                            </div>
                          </td>
                          <td>{referral.facility}</td>
                          <td>{referral.department}</td>
                          <td>{new Date(referral.date).toLocaleDateString()}</td>
                          <td>
                            <span className={`priority-badge ${referral.priority.toLowerCase()}`}>
                              {referral.priority}
                            </span>
                          </td>
                          <td>
                            <select 
                              value={referral.status.toLowerCase().replace(' ', '-')}
                              onChange={(e) => handleStatusChange(referral.id, e.target.value)}
                              className={`status-select ${referral.status.toLowerCase().replace(' ', '-')}`}
                            >
                              <option value="pending">Pending</option>
                              <option value="in-progress">In Progress</option>
                              <option value="completed">Completed</option>
                            </select>
                          </td>
                          <td>
                            <div className="actions">
                              <button className="icon-btn" title="View">
                                <FileText size={16} />
                              </button>
                              <button className="icon-btn" title="Edit">
                                <Edit2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                <div className="table-footer">
                  <div className="pagination">
                    <button className="pagination-btn">
                      <ChevronLeft size={16} />
                    </button>
                    <span>1 of 1</span>
                    <button className="pagination-btn">
                      <ChevronRight size={16} />
                    </button>
                  </div>
                  
                  <button 
                    className="btn primary"
                    onClick={() => setShowNewReferralForm(true)}
                  >
                    <Plus size={16} /> New Referral
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Referrals;
