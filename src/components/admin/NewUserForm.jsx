import React, { useState } from 'react';
import { X, User, Mail, Phone, Key, Building, Shield, UserPlus } from 'lucide-react';
import './NewUserForm.css';

const NewUserForm = ({ onClose, onSave }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    nid: '',
    role: 'clinician',
    facility: '',
    username: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords don't match!");
      return;
    }
    onSave(formData);
  };

  return (
    <div className="modal-overlay">
      <div className="new-user-modal">
        <div className="modal-header">
          <h3>Register New User</h3>
          <button onClick={onClose} className="close-button">
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="user-form">
          <div className="form-section">
            <h4>Personal Information</h4>
            <div className="form-row">
              <div className="form-group">
                <label>First Name</label>
                <div className="input-with-icon">
                  <User size={16} className="input-icon" />
                  <input 
                    type="text" 
                    name="firstName" 
                    value={formData.firstName}
                    onChange={handleChange}
                    required 
                    placeholder="Enter first name"
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <div className="input-with-icon">
                  <User size={16} className="input-icon" />
                  <input 
                    type="text" 
                    name="lastName" 
                    value={formData.lastName}
                    onChange={handleChange}
                    required 
                    placeholder="Enter last name"
                  />
                </div>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Email</label>
                <div className="input-with-icon">
                  <Mail size={16} className="input-icon" />
                  <input 
                    type="email" 
                    name="email" 
                    value={formData.email}
                    onChange={handleChange}
                    required 
                    placeholder="Enter email address"
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <div className="input-with-icon">
                  <Phone size={16} className="input-icon" />
                  <input 
                    type="tel" 
                    name="phone" 
                    value={formData.phone}
                    onChange={handleChange}
                    required 
                    placeholder="+256 700 000000"
                  />
                </div>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>National ID</label>
                <div className="input-with-icon">
                  <User size={16} className="input-icon" />
                  <input 
                    type="text" 
                    name="nid" 
                    value={formData.nid}
                    onChange={handleChange}
                    required 
                    placeholder="Enter national ID"
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Role</label>
                <div className="input-with-icon">
                  <Shield size={16} className="input-icon" />
                  <select 
                    name="role" 
                    value={formData.role}
                    onChange={handleChange}
                    className="select-input"
                    required
                  >
                    <option value="admin">Admin</option>
                    <option value="clinician">Clinician</option>
                    <option value="lab">Lab Technician</option>
                    <option value="pharmacist">Pharmacist</option>
                    <option value="billing">Billing</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Facility</label>
                <div className="input-with-icon">
                  <Building size={16} className="input-icon" />
                  <select 
                    name="facility" 
                    value={formData.facility}
                    onChange={handleChange}
                    className="select-input"
                    required
                  >
                    <option value="">Select facility</option>
                    <option value="mulago">Mulago National Referral Hospital</option>
                    <option value="walimu">Walimu Lab Services</option>
                    <option value="citycare">CityCare Pharmacy</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label>Username</label>
                <div className="input-with-icon">
                  <User size={16} className="input-icon" />
                  <input 
                    type="text" 
                    name="username" 
                    value={formData.username}
                    onChange={handleChange}
                    required 
                    placeholder="Choose a username"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h4>Account Security</h4>
            <div className="form-row">
              <div className="form-group">
                <label>Password</label>
                <div className="input-with-icon">
                  <Key size={16} className="input-icon" />
                  <input 
                    type="password" 
                    name="password" 
                    value={formData.password}
                    onChange={handleChange}
                    required 
                    placeholder="Create a password"
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Confirm Password</label>
                <div className="input-with-icon">
                  <Key size={16} className="input-icon" />
                  <input 
                    type="password" 
                    name="confirmPassword" 
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required 
                    placeholder="Confirm your password"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button type="button" onClick={onClose} className="cancel-button">
              Cancel
            </button>
            <button type="submit" className="submit-button">
              <UserPlus size={16} /> Create User
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewUserForm;
