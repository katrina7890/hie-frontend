import React, { useState } from 'react';
import { 
  Search, Bell, LogOut, Calendar, User, Clock, 
  Stethoscope, Activity, ClipboardList, LayoutDashboard,
  FileText, FileText as FileTextIcon, Plus, ChevronRight
} from 'lucide-react';
import './Encounters.css';

const Encounters = () => {
  const [activeTab, setActiveTab] = useState('today');
  const [searchTerm, setSearchTerm] = useState('');

  // Mock data
  const recentAppointments = [
    {
      id: 1,
      patient: 'John Doe',
      type: 'Consultation',
      time: '10:00 AM',
      status: 'Completed',
      doctor: 'Dr. Sarah Johnson',
      avatar: 'JD'
    },
    {
      id: 2,
      patient: 'Jane Smith',
      type: 'Follow-up',
      time: '11:30 AM',
      status: 'In Progress',
      doctor: 'Dr. Michael Chen',
      avatar: 'JS'
    },
    {
      id: 3,
      patient: 'Robert Johnson',
      type: 'Check-up',
      time: '02:15 PM',
      status: 'Scheduled',
      doctor: 'Dr. Emily Wilson',
      avatar: 'RJ'
    },
  ];

  const upcomingAppointments = [
    {
      id: 4,
      patient: 'Alice Williams',
      type: 'Consultation',
      date: 'Tomorrow',
      time: '09:00 AM',
      doctor: 'Dr. Sarah Johnson'
    },
    {
      id: 5,
      patient: 'David Brown',
      type: 'Surgery',
      date: 'Nov 26, 2025',
      time: '01:30 PM',
      doctor: 'Dr. Michael Chen'
    },
  ];

  const recentSurgeries = [
    {
      id: 101,
      patient: 'Michael Scott',
      procedure: 'Appendectomy',
      date: 'Nov 23, 2025',
      status: 'Recovering',
      doctor: 'Dr. Emily Wilson'
    },
    {
      id: 102,
      patient: 'Pam Beesly',
      procedure: 'Knee Arthroscopy',
      date: 'Nov 22, 2025',
      status: 'Discharged',
      doctor: 'Dr. Robert Taylor'
    },
  ];

  const renderStatusBadge = (status) => {
    const statusClasses = {
      'Completed': 'status-completed',
      'In Progress': 'status-in-progress',
      'Scheduled': 'status-scheduled',
      'Recovering': 'status-recovering',
      'Discharged': 'status-discharged'
    };
    
    return (
      <span className={`status-badge ${statusClasses[status] || ''}`}>
        {status}
      </span>
    );
  };

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <div className="encounters-container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="logo">
          <h2>MediCare</h2>
        </div>
        <nav className="nav-menu">
          <a href="/dashboard" className="nav-item">
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </a>
          <a href="/admin" className="nav-item">
            <User size={20} />
            <span>Admin</span>
          </a>
          <a href="/encounters" className="nav-item active">
            <ClipboardList size={20} />
            <span>Encounters</span>
          </a>
          <a href="/certificates" className="nav-item">
            <FileText size={20} />
            <span>Certificates</span>
          </a>
          <a href="/consent" className="nav-item">
            <FileTextIcon size={20} />
            <span>Consent</span>
          </a>
        </nav>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Top Bar */}
        <div className="topbar">
          <div className="search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search patients, appointments, or records..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="actions">
            <button className="btn-icon">
              <Bell size={20} />
            </button>
            <button className="btn primary">
              <Plus size={16} /> New Appointment
            </button>
          </div>
        </div>

        <div className="content">
          {/* Tabs */}
          <div className="tabs">
            <button 
              className={`tab ${activeTab === 'today' ? 'active' : ''}`}
              onClick={() => setActiveTab('today')}
            >
              Today's Appointments
            </button>
            <button 
              className={`tab ${activeTab === 'upcoming' ? 'active' : ''}`}
              onClick={() => setActiveTab('upcoming')}
            >
              Upcoming
            </button>
            <button 
              className={`tab ${activeTab === 'surgeries' ? 'active' : ''}`}
              onClick={() => setActiveTab('surgeries')}
            >
              Recent Surgeries
            </button>
          </div>

          {/* Main Content Grid */}
          <div className="dashboard-grid">
            {/* Today's Appointments */}
            <div className={`panel ${activeTab === 'today' ? 'active' : ''}`}>
              <div className="panel-header">
                <h3><ClipboardList size={20} /> Today's Appointments</h3>
                <button className="btn-text">
                  View All <ChevronRight size={16} />
                </button>
              </div>
              <div className="appointment-list">
                {recentAppointments.map(appointment => (
                  <div key={appointment.id} className="appointment-card">
                    <div className="avatar">{appointment.avatar}</div>
                    <div className="appointment-details">
                      <div className="patient-name">{appointment.patient}</div>
                      <div className="appointment-meta">
                        <span>{appointment.type}</span>
                        <span>•</span>
                        <span>{appointment.time}</span>
                        <span>•</span>
                        <span>{appointment.doctor}</span>
                      </div>
                    </div>
                    {renderStatusBadge(appointment.status)}
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Appointments */}
            <div className={`panel ${activeTab === 'upcoming' ? 'active' : ''}`}>
              <div className="panel-header">
                <h3><Calendar size={20} /> Upcoming Appointments</h3>
                <button className="btn-text">
                  View All <ChevronRight size={16} />
                </button>
              </div>
              <div className="appointment-list">
                {upcomingAppointments.map(appointment => (
                  <div key={appointment.id} className="appointment-card">
                    <div className="appointment-date">
                      <div className="date">{appointment.date}</div>
                      <div className="time">{appointment.time}</div>
                    </div>
                    <div className="appointment-details">
                      <div className="patient-name">{appointment.patient}</div>
                      <div className="appointment-meta">
                        <span>{appointment.type}</span>
                        <span>•</span>
                        <span>{appointment.doctor}</span>
                      </div>
                    </div>
                    <button className="btn-icon">
                      <ChevronRight size={20} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Surgeries */}
            <div className={`panel ${activeTab === 'surgeries' ? 'active' : ''}`}>
              <div className="panel-header">
                <h3><Activity size={20} /> Recent Surgeries</h3>
                <button className="btn-text">
                  View All <ChevronRight size={16} />
                </button>
              </div>
              <div className="surgery-list">
                {recentSurgeries.map(surgery => (
                  <div key={surgery.id} className="surgery-card">
                    <div className="surgery-details">
                      <div className="patient-name">{surgery.patient}</div>
                      <div className="surgery-meta">
                        <span>{surgery.procedure}</span>
                        <span>•</span>
                        <span>{surgery.date}</span>
                      </div>
                      <div className="doctor">
                        <User size={14} /> {surgery.doctor}
                      </div>
                    </div>
                    {renderStatusBadge(surgery.status)}
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon primary">
                  <User size={20} />
                </div>
                <div className="stat-details">
                  <div className="stat-value">24</div>
                  <div className="stat-label">Patients Today</div>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon success">
                  <Stethoscope size={20} />
                </div>
                <div className="stat-details">
                  <div className="stat-value">8</div>
                  <div className="stat-label">Consultations</div>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon warning">
                  <Activity size={20} />
                </div>
                <div className="stat-details">
                  <div className="stat-value">3</div>
                  <div className="stat-label">Surgeries</div>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon info">
                  <Clock size={20} />
                </div>
                <div className="stat-details">
                  <div className="stat-value">15 min</div>
                  <div className="stat-label">Avg. Wait Time</div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Sidebar - Doctor's Schedule */}
          <div className="right-sidebar">
            <div className="panel">
              <div className="panel-header">
                <h3><Calendar size={20} /> Doctor's Schedule</h3>
              </div>
              <div className="schedule-list">
                <div className="schedule-item">
                  <div className="schedule-time">09:00 AM</div>
                  <div className="schedule-details">
                    <div className="patient">John Smith</div>
                    <div className="type">Consultation</div>
                  </div>
                </div>
                <div className="schedule-item current">
                  <div className="schedule-time">10:30 AM</div>
                  <div className="schedule-details">
                    <div className="patient">Sarah Johnson</div>
                    <div className="type">Follow-up</div>
                  </div>
                </div>
                <div className="schedule-item">
                  <div className="schedule-time">11:45 AM</div>
                  <div className="schedule-details">
                    <div className="patient">Michael Brown</div>
                    <div className="type">Check-up</div>
                  </div>
                </div>
                <div className="schedule-item">
                  <div className="schedule-time">02:00 PM</div>
                  <div className="schedule-details">
                    <div className="patient">Emily Davis</div>
                    <div className="type">Surgery</div>
                  </div>
                </div>
              </div>
              <div className="panel-footer">
                <button className="btn-text">
                  View Full Schedule <ChevronRight size={16} />
                </button>
              </div>
            </div>

            <div className="panel quick-actions">
              <h3>Quick Actions</h3>
              <div className="action-buttons">
                <button className="action-btn">
                  <Plus size={18} />
                  <span>New Patient</span>
                </button>
                <button className="action-btn">
                  <FileText size={18} />
                  <span>Write Prescription</span>
                </button>
                <button className="action-btn">
                  <ClipboardList size={18} />
                  <span>Add Note</span>
                </button>
                <button className="action-btn">
                  <Calendar size={18} />
                  <span>Schedule Follow-up</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Encounters;