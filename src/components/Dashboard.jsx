import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, FileText } from 'lucide-react';
import NewPatientForm from './patient/NewPatientForm';
import NewPrescriptionForm from './prescription/NewPrescriptionForm';

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showNewPatientForm, setShowNewPatientForm] = useState(false);
  const [showNewPrescriptionForm, setShowNewPrescriptionForm] = useState(false);

  const handleNavigation = (path) => {
    setActiveTab(path);
    navigate(path);
  };

  return (
    <div className="dashboard-container">
      {/* Top Bar */}
      <div className="topbar">
        <div className="topbar-left">
          <div className="brand-mark"></div>
          <div className="brand-name">Uganda HIE</div>
        </div>
        <div className="topbar-right">
          <div className="badge">Secure Access</div>
          <div className="help-btn">Help</div>
        </div>
      </div>

      <div className="dashboard-content">
        {/* Sidebar */}
        <div className="sidebar">
          <div className="brand-section">
            <div className="brand-mark"></div>
            <h2>Uganda HIE</h2>
            <p className="brand-description">
              National Health Information Exchange connecting providers for
              clinical data, referrals, labs, pharmacy and claims—privacy-first
              with consent controls.
            </p>
          </div>
          
          <div className="stats">
            <div className="stat-item">
              <i className="fas fa-lock"></i>
              <span>End-to-end encrypted</span>
            </div>
            <div className="stat-item">
              <i className="fas fa-shield-alt"></i>
              <span>MOH compliant access</span>
            </div>
            <div className="stat-item">
              <i className="fas fa-history"></i>
              <span>Audit trails for all actions</span>
            </div>
          </div>

          <nav className="main-nav">
            <Link to="/dashboard" className="nav-item active">
              <i className="fas fa-tachometer-alt"></i>
              <span>Dashboard</span>
            </Link>
            <Link 
              to="/patient/summary" 
              className={`nav-item ${activeTab === 'patient/summary' ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                setActiveTab('patient/summary');
                navigate('/patient/summary');
              }}
            >
              <i className="fas fa-user-injured"></i>
              <span>Patient Summary</span>
            </Link>
            <Link to="/encounters" className="nav-item">
              <i className="fas fa-notes-medical"></i>
              <span>Encounters</span>
            </Link>
            <Link 
              to="/certificates" 
              className={`nav-item ${activeTab === 'certificates' ? 'active' : ''}`}
              onClick={() => setActiveTab('certificates')}
            >
              <i className="fas fa-certificate"></i>
              <span>Certificates</span>
            </Link>
            <Link to="/labs" className="nav-item" onClick={() => setActiveTab('labs')}>
              <i className="fas fa-flask"></i>
              <span>Labs</span>
            </Link>
            <Link to="/referrals" className="nav-item" onClick={() => setActiveTab('referrals')}>
              <i className="fas fa-exchange-alt"></i>
              <span>Referrals</span>
            </Link>
            <Link 
              to="/pharmacy" 
              className={`nav-item ${activeTab === 'pharmacy' ? 'active' : ''}`}
              onClick={() => setActiveTab('pharmacy')}
            >
              <i className="fas fa-pills"></i>
              <span>Medications</span>
            </Link>
            <Link to="/reports" className="nav-item">
              <i className="fas fa-chart-bar"></i>
              <span>Reports</span>
            </Link>
          </nav>
        </div>

        {/* Main Content */}
        <div className="main-content">
          <header className="content-header">
            <h1>Dashboard</h1>
            <div className="user-menu">
              <div className="user-avatar">
                <i className="fas fa-user-md"></i>
              </div>
              <span>Dr. Namusoke</span>
              <i className="fas fa-chevron-down"></i>
            </div>
          </header>

          <div className="dashboard-stats">
            <div 
              className="stat-card primary" 
              onClick={() => handleNavigation('/patient/summary')}
              style={{ cursor: 'pointer' }}
            >
              <div className="stat-icon">
                <i className="fas fa-user-injured"></i>
              </div>
              <div className="stat-info">
                <h3>Patients</h3>
                <p>View and manage patient records</p>
              </div>
              <div className="stat-trend">
                <i className="fas fa-arrow-right"></i>
              </div>
            </div>

            <div className="stat-card success">
              <div className="stat-icon">
                <i className="fas fa-notes-medical"></i>
              </div>
              <div className="stat-info">
                <h3>342</h3>
                <p>Today's Encounters</p>
              </div>
              <div className="stat-trend up">+5%</div>
            </div>

            <div className="stat-card warning">
              <div className="stat-icon">
                <i className="fas fa-flask"></i>
              </div>
              <div className="stat-info">
                <h3>87</h3>
                <p>Pending Labs</p>
              </div>
              <div className="stat-trend down">-3%</div>
            </div>

            <div className="stat-card info">
              <div className="stat-icon">
                <i className="fas fa-pills"></i>
              </div>
              <div className="stat-info">
                <h3>156</h3>
                <p>Prescriptions</p>
              </div>
              <div className="stat-trend up">+8%</div>
            </div>
          </div>

          <div className="dashboard-grid">
            <div className="recent-activity card">
              <div className="card-header">
                <h3>Recent Activity</h3>
                <button className="btn-text">View All</button>
              </div>
              <div className="activity-list">
                {[1, 2, 3, 4, 5].map((item) => (
                  <div key={item} className="activity-item">
                    <div className="activity-icon">
                      <i className="fas fa-user-md"></i>
                    </div>
                    <div className="activity-details">
                      <p>New patient registered: John Doe</p>
                      <span className="time-ago">2 hours ago</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="quick-actions card">
              <div className="card-header">
                <h3>Quick Actions</h3>
              </div>
              <div className="action-buttons">
                <button 
                  className="action-btn"
                  onClick={() => setShowNewPatientForm(true)}
                >
                  <Plus size={16} />
                  <span>New Patient</span>
                </button>
                <button className="action-btn">
                  <i className="fas fa-notes-medical"></i>
                  <span>New Encounter</span>
                </button>
                <button 
                  className="action-btn"
                  onClick={() => setShowNewPrescriptionForm(true)}
                >
                  <FileText size={16} />
                  <span>Prescribe</span>
                </button>
                <button className="action-btn">
                  <i className="fas fa-flask"></i>
                  <span>Order Labs</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {showNewPatientForm && (
        <NewPatientForm onClose={() => setShowNewPatientForm(false)} />
      )}
      
      {showNewPrescriptionForm && (
        <NewPrescriptionForm onClose={() => setShowNewPrescriptionForm(false)} />
      )}
    </div>
  );
};

export default Dashboard;
