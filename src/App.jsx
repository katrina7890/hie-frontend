import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import './App.css';
import Dashboard from './components/Dashboard';
import PatientSummary from './components/patient/PatientSummary';
import Certificates from './components/Certificates';
import Labs from './components/Labs';
import Referrals from './components/Referrals';
import ConsentPrivacy from './components/ConsentPrivacy';
import BillingClaims from './components/BillingClaims';
import AdminDashboard from './components/AdminDashboard';
import Pharmacy from './components/Pharmacy';
import Encounters from './components/Encounters';
import './styles/Dashboard.css';

// Mock components for each page - in a real app, these would be separate files
const Claims = () => <div className="p-6"><h1 className="text-2xl font-bold mb-4">Claims</h1><p>Submit and manage insurance claims</p></div>;
const Profile = () => <div className="p-6"><h1 className="text-2xl font-bold mb-4">Profile</h1><p>Manage your account settings</p></div>;
const Settings = () => <div className="p-6"><h1 className="text-2xl font-bold mb-4">Settings</h1><p>Configure system settings</p></div>;
const Login = ({ onLogin }) => (
  <div className="min-h-screen flex" style={{
    '--background': '#f6fbf7',
    '--foreground': '#0b3a2e',
    '--border': '#d6e9e0',
    '--input': '#ffffff',
    '--primary': '#007a4d',
    '--primary-foreground': '#ffffff',
    '--secondary': '#e8f6ee',
    '--secondary-foreground': '#0b3a2e',
    '--muted': '#f2f6f4',
    '--muted-foreground': '#6b7a73',
    '--success': '#0fa66b',
    '--success-foreground': '#ffffff',
    '--accent': '#ffb000',
    '--accent-foreground': '#08221a',
    '--destructive': '#d9302a',
    '--destructive-foreground': '#ffffff',
    '--warning': '#ff8a00',
    '--warning-foreground': '#08221a',
    '--card': '#ffffff',
    '--card-foreground': '#092f27',
    '--sidebar': '#e9f7f2',
    '--sidebar-foreground': '#044032',
    '--sidebar-primary': '#007a4d',
    '--sidebar-primary-foreground': '#ffffff',
    '--radius-sm': '4px',
    '--radius-md': '6px',
    '--radius-lg': '8px',
    '--radius-xl': '12px',
    fontFamily: 'Inter, sans-serif'
  }}>
    {/* Top Bar */}
    <div className="topbar-lite">
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div className="brand-mark"></div>
        <div style={{ fontSize: '14px', fontWeight: '600' }}>Uganda HIE</div>
      </div>
      <div className="right">
        <div className="badge">Secure Access</div>
        <div className="mini-link">Help</div>
      </div>
    </div>

    {/* Left Sidebar */}
    <div className="left-brand">
      <div className="brand-top">
        <div className="brand-mark"></div>
        <div className="brand-title">Uganda HIE</div>
      </div>
      <div className="brand-copy">
        National Health Information Exchange connecting providers for
        clinical data, referrals, labs, pharmacy and claims—privacy-first
        with consent controls.
      </div>
      <div className="stats">
        <div className="stat">
          <i className="fas fa-lock"></i>
          <div>End-to-end encrypted</div>
        </div>
        <div className="stat">
          <i className="fas fa-shield-alt"></i>
          <div>MOH compliant access</div>
        </div>
        <div className="stat">
          <i className="fas fa-history"></i>
          <div>Audit trails for all actions</div>
        </div>
      </div>
    </div>

    {/* Right Content */}
    <div className="right-area">
      <div className="card">
        <div className="card-header">
          <div>
            <div className="card-title">Login & Role Selection</div>
            <div className="card-sub">
              Use your facility credentials. Two-factor code required if
              enabled.
            </div>
          </div>
          <div className="help">
            <div className="mini-link">
              Forgot password
            </div>
          </div>
        </div>
        <div className="card-body">
          <div className="col">
            <div>
              <div className="label">Facility</div>
              <div className="input">Mulago Hospital</div>
            </div>
            <div>
              <div className="label">Username</div>
              <input type="text" className="input" placeholder="e.g., a.namusoke" />
            </div>
            <div>
              <div className="label">Password</div>
              <input type="password" className="input" placeholder="••••••••" />
            </div>
            <div className="row">
              <button className="btn">
                <i className="fas fa-mobile-alt"></i> Send 2FA code
              </button>
              <button className="btn ghost">
                <i className="fas fa-qrcode"></i> Use authenticator
              </button>
            </div>
            <div>
              <div className="label">Enter 2FA code (optional)</div>
              <div className="otp">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <input key={i} type="text" maxLength={1} className="box" />
                ))}
              </div>
              <div className="muted">SMS or app-generated code</div>
            </div>
          </div>
          <div className="col">
            <div>
              <div className="label">Select role</div>
              <div className="roles">
                {[
                  { icon: 'user-md', name: 'Clinician' },
                  { icon: 'user-nurse', name: 'Nurse' },
                  { icon: 'flask', name: 'Lab Technician' },
                  { icon: 'pills', name: 'Pharmacist' },
                  { icon: 'wallet', name: 'Billing Officer' },
                  { icon: 'building', name: 'Insurer' },
                  { icon: 'user-shield', name: 'Administrator' },
                  { icon: 'code', name: 'Developer' }
                ].map((role, index) => (
                  <div key={role.name} className={`role ${index === 0 ? 'selected' : ''}`}>
                    <i className={`fas fa-${role.icon}`}></i>
                    {role.name}
                  </div>
                ))}
              </div>
            </div>
            <div className="divider"></div>
            <div>
              <div className="label">Session options</div>
              <div className="row">
                <div className="role">
                  <i className="far fa-clock"></i> 8h session
                </div>
                <div className="role">
                  <i className="fas fa-globe"></i> English (EN)
                </div>
              </div>
            </div>
            <div className="divider"></div>
            <div className="notice">
              <i className="fas fa-info-circle"></i>
              <div>
                By continuing you consent to share data per facility
                policies.
              </div>
            </div>
          </div>
        </div>
        <div className="footer-actions">
          <div className="notice">
            <i className="fas fa-shield-alt"></i> Role-based
            dashboard after login
          </div>
          <div className="row">
            <button className="btn">
              <i className="far fa-eye"></i> View privacy policy
            </button>
            <button 
              className="btn primary"
              onClick={onLogin}
            >
              <i className="fas fa-sign-in-alt"></i> Sign in
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    // Set active tab based on current path
    const path = location.pathname;
    if (path.startsWith('/patient/')) {
      setActiveTab('patient/summary');
    } else {
      const lastSegment = path.split('/').pop() || 'dashboard';
      setActiveTab(lastSegment);
    }
  }, [location]);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className={`bg-white shadow-lg ${sidebarOpen ? 'w-64' : 'w-20'} transition-all duration-300 ease-in-out`}>
        <div className="p-4 flex items-center">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <i className="fas fa-shield-alt text-white text-xl"></i>
          </div>
          {sidebarOpen && <h1 className="text-xl font-semibold text-gray-800 ml-3">Uganda HIE System</h1>}
        </div>
        <nav className="mt-8">
          <Link to="/dashboard" className={`block py-2.5 px-4 ${activeTab === 'dashboard' ? 'bg-gray-100 text-primary' : 'text-gray-600 hover:bg-gray-100'} rounded-lg mx-2 flex items-center`}>
            <i className="fas fa-tachometer-alt w-6 text-center"></i>
            {sidebarOpen && <span className="ml-3">Dashboard</span>}
          </Link>
          <Link to="/patient/summary" className={`block py-2.5 px-4 ${activeTab === 'patient/summary' ? 'bg-gray-100 text-primary' : 'text-gray-600 hover:bg-gray-100'} rounded-lg mx-2 flex items-center`}>
            <i className="fas fa-file-medical w-6 text-center"></i>
            {sidebarOpen && <span className="ml-3">Patient Summary</span>}
          </Link>
          <Link to="/encounters" className={`block py-2.5 px-4 ${activeTab === 'encounters' ? 'bg-gray-100 text-primary' : 'text-gray-600 hover:bg-gray-100'} rounded-lg mx-2 flex items-center`}>
            <i className="fas fa-notes-medical w-6 text-center"></i>
            {sidebarOpen && <span className="ml-3">Encounters</span>}
          </Link>
          <Link to="/claims" className={`block py-2.5 px-4 ${activeTab === 'claims' ? 'bg-gray-100 text-primary' : 'text-gray-600 hover:bg-gray-100'} rounded-lg mx-2 flex items-center`}>
            <i className="fas fa-file-medical w-6 text-center"></i>
            {sidebarOpen && <span className="ml-3">Submit Claim</span>}
          </Link>
          <Link to="/claim-status" className={`block py-2.5 px-4 ${activeTab === 'claim-status' ? 'bg-gray-100 text-primary' : 'text-gray-600 hover:bg-gray-100'} rounded-lg mx-2 flex items-center`}>
            <i className="fas fa-clipboard-list w-6 text-center"></i>
            {sidebarOpen && <span className="ml-3">Claim Status</span>}
          </Link>
          <Link to="/profile" className={`block py-2.5 px-4 ${activeTab === 'profile' ? 'bg-gray-100 text-primary' : 'text-gray-600 hover:bg-gray-100'} rounded-lg mx-2 flex items-center`}>
            <i className="fas fa-user w-6 text-center"></i>
            {sidebarOpen && <span className="ml-3">Profile</span>}
          </Link>
          <Link to="/settings" className={`block py-2.5 px-4 ${activeTab === 'settings' ? 'bg-gray-100 text-primary' : 'text-gray-600 hover:bg-gray-100'} rounded-lg mx-2 flex items-center`}>
            <i className="fas fa-cog w-6 text-center"></i>
            {sidebarOpen && <span className="ml-3">Settings</span>}
          </Link>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="bg-white shadow-sm z-10">
          <div className="flex items-center justify-between h-16 px-6">
            <button 
              onClick={toggleSidebar}
              className="text-gray-500 hover:text-gray-700 focus:outline-none"
            >
              <i className={`fas ${sidebarOpen ? 'fa-chevron-left' : 'fa-bars'} text-xl`}></i>
            </button>
            
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-500 hover:text-gray-700 focus:outline-none relative">
                <i className="fas fa-bell text-xl"></i>
                <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500"></span>
              </button>
              <div className="relative">
                <button className="flex items-center space-x-2 focus:outline-none">
                  <img src="https://randomuser.me/api/portraits/men/1.jpg" alt="Profile" className="w-8 h-8 rounded-full border-2 border-primary" />
                  {sidebarOpen && <span className="text-gray-700">John D.</span>}
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6 bg-gray-50">
          {children}
        </main>
      </div>
    </div>
  );
};

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    // Check if user was previously authenticated
    return localStorage.getItem('isAuthenticated') === 'true';
  });
  const [isLoading, setIsLoading] = useState(true);

  // Check authentication status on initial load
  useEffect(() => {
    const storedAuth = localStorage.getItem('isAuthenticated') === 'true';
    setIsAuthenticated(storedAuth);
    setIsLoading(false);
  }, []);

  const handleLogin = () => {
    localStorage.setItem('isAuthenticated', 'true');
    setIsAuthenticated(true);
    return <Navigate to="/dashboard" replace />;
  };

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    setIsAuthenticated(false);
    return <Navigate to="/" replace />;
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={isLoading ? <div className="loading">Loading...</div> : (isAuthenticated ? <Navigate to="/dashboard" /> : <Login onLogin={handleLogin} />)} />
        <Route 
          path="/dashboard" 
          element={
            isLoading ? (
              <div className="loading">Loading...</div>
            ) : isAuthenticated ? (
              <Dashboard />
            ) : (
              <Navigate to="/" />
            )
          } 
        />
        <Route 
          path="/patient/summary" 
          element={
            isLoading ? (
              <div className="loading">Loading...</div>
            ) : isAuthenticated ? (
              <PatientSummary />
            ) : (
              <Navigate to="/" />
            )
          } 
        />
        <Route 
          path="/labs" 
          element={
            isLoading ? (
              <div className="loading">Loading...</div>
            ) : isAuthenticated ? (
              <Labs />
            ) : (
              <Navigate to="/" />
            )
          } 
        />
        <Route 
          path="/referrals" 
          element={
            isLoading ? (
              <div className="loading">Loading...</div>
            ) : isAuthenticated ? (
              <Referrals />
            ) : (
              <Navigate to="/" />
            )
          } 
        />
        <Route 
          path="/consent-privacy" 
          element={
            isLoading ? (
              <div className="loading">Loading...</div>
            ) : isAuthenticated ? (
              <ConsentPrivacy />
            ) : (
              <Navigate to="/" />
            )
          } 
        />
        <Route 
          path="/billing-claims" 
          element={
            isLoading ? (
              <div className="loading">Loading...</div>
            ) : isAuthenticated ? (
              <BillingClaims />
            ) : (
              <Navigate to="/" />
            )
          } 
        />
        <Route 
          path="/pharmacy" 
          element={
            isLoading ? (
              <div className="loading">Loading...</div>
            ) : isAuthenticated ? (
              <Pharmacy />
            ) : (
              <Navigate to="/" />
            )
          } 
        />
        <Route 
          path="/admin" 
          element={
            isLoading ? (
              <div className="loading">Loading...</div>
            ) : isAuthenticated ? (
              <AdminDashboard />
            ) : (
              <Navigate to="/" />
            )
          } 
        />
        <Route 
          path="/certificates" 
          element={
            isLoading ? (
              <div className="loading">Loading...</div>
            ) : isAuthenticated ? (
              <Certificates />
            ) : (
              <Navigate to="/" />
            )
          } 
        />
        <Route 
          path="/encounters" 
          element={
            isLoading ? (
              <div className="loading">Loading...</div>
            ) : isAuthenticated ? (
              <Encounters />
            ) : (
              <Navigate to="/" />
            )
          } 
        />
        <Route path="*" element={<Navigate to="/dashboard" />} />
        <Route 
          path="/claims" 
          element={
            isLoading ? (
              <div className="loading">Loading...</div>
            ) : isAuthenticated ? (
              <Claims />
            ) : (
              <Navigate to="/" />
            )
          } 
        />
<Route 
          path="/claim-status" 
          element={
            isLoading ? (
              <div className="loading">Loading...</div>
            ) : isAuthenticated ? (
              <div className="dashboard-container">
                <div className="main-content">
                  <h1 className="text-2xl font-bold mb-4">Claim Status</h1>
                  <p>Claim status tracking will be here</p>
                </div>
              </div>
            ) : (
              <Navigate to="/" />
            )
          } 
        />
<Route 
          path="/profile" 
          element={
            isLoading ? (
              <div className="loading">Loading...</div>
            ) : isAuthenticated ? (
              <div className="dashboard-container">
                <Profile />
              </div>
            ) : (
              <Navigate to="/" />
            )
          } 
        />
        <Route 
          path="/settings" 
          element={
            isLoading ? (
              <div className="loading">Loading...</div>
            ) : isAuthenticated ? (
              <div className="dashboard-container">
                <Settings />
              </div>
            ) : (
              <Navigate to="/" />
            )
          } 
        />
      </Routes>
    </Router>
  );
}

// Add some basic loading styles
const loadingStyles = `
  .loading {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    font-size: 1.2rem;
    color: #007a4d;
  }
`;

// Inject styles
const styleElement = document.createElement('style');
styleElement.textContent = loadingStyles;
document.head.appendChild(styleElement);

export default App
