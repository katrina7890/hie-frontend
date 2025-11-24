import React, { useState } from 'react';
import { X, User, Search, Calendar, MapPin, Stethoscope, FileText, Plus } from 'lucide-react';
import './NewReferralForm.css';

const NewReferralForm = ({ onClose }) => {
  const [formData, setFormData] = useState({
    patient: '',
    date: new Date().toISOString().split('T')[0],
    priority: 'routine',
    facility: '',
    department: '',
    reason: '',
    clinicalNotes: '',
    testsRequested: [],
    newTest: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const addTest = () => {
    if (formData.newTest.trim()) {
      setFormData(prev => ({
        ...prev,
        testsRequested: [...prev.testsRequested, prev.newTest.trim()],
        newTest: ''
      }));
    }
  };

  const removeTest = (index) => {
    const updatedTests = formData.testsRequested.filter((_, i) => i !== index);
    setFormData(prev => ({
      ...prev,
      testsRequested: updatedTests
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Referral submitted:', formData);
    onClose();
  };

  return (
    <div className="new-referral-form-overlay">
      <div className="new-referral-form">
        <div className="form-header">
          <h3>New Referral</h3>
          <button onClick={onClose} className="close-btn">
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-section">
            <h4>Patient Information</h4>
            <div className="form-group">
              <label>Patient Name *</label>
              <div className="input-with-icon">
                <User size={16} className="input-icon" />
                <input 
                  type="text" 
                  name="patient" 
                  value={formData.patient}
                  onChange={handleChange}
                  placeholder="Search patient..."
                  required 
                />
                <Search size={16} className="search-icon" />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Date *</label>
                <div className="input-with-icon">
                  <Calendar size={16} className="input-icon" />
                  <input 
                    type="date" 
                    name="date" 
                    value={formData.date}
                    onChange={handleChange}
                    required 
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Priority *</label>
                <select 
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  required
                >
                  <option value="routine">Routine</option>
                  <option value="urgent">Urgent</option>
                  <option value="emergency">Emergency</option>
                </select>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h4>Referral Details</h4>
            <div className="form-row">
              <div className="form-group">
                <label>Referring Facility *</label>
                <div className="input-with-icon">
                  <MapPin size={16} className="input-icon" />
                  <input 
                    type="text" 
                    name="facility" 
                    value={formData.facility}
                    onChange={handleChange}
                    placeholder="Enter facility name"
                    required 
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Department/Unit *</label>
                <div className="input-with-icon">
                  <Stethoscope size={16} className="input-icon" />
                  <select 
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select department</option>
                    <option value="cardiology">Cardiology</option>
                    <option value="dermatology">Dermatology</option>
                    <option value="endocrinology">Endocrinology</option>
                    <option value="gastroenterology">Gastroenterology</option>
                    <option value="neurology">Neurology</option>
                    <option value="oncology">Oncology</option>
                    <option value="orthopedics">Orthopedics</option>
                    <option value="pediatrics">Pediatrics</option>
                    <option value="psychiatry">Psychiatry</option>
                    <option value="surgery">Surgery</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="form-group">
              <label>Reason for Referral *</label>
              <input 
                type="text" 
                name="reason" 
                value={formData.reason}
                onChange={handleChange}
                placeholder="Enter reason for referral"
                required 
              />
            </div>

            <div className="form-group">
              <label>Clinical Notes</label>
              <div className="input-with-icon">
                <FileText size={16} className="input-icon" />
                <textarea 
                  name="clinicalNotes"
                  value={formData.clinicalNotes}
                  onChange={handleChange}
                  placeholder="Enter clinical notes..."
                  rows="3"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Tests Requested</label>
              <div className="test-input-container">
                <div className="input-with-icon">
                  <input 
                    type="text" 
                    value={formData.newTest}
                    onChange={(e) => setFormData(prev => ({ ...prev, newTest: e.target.value }))}
                    placeholder="Add test (press Enter to add)"
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTest())}
                  />
                  <button 
                    type="button" 
                    className="add-test-btn"
                    onClick={addTest}
                  >
                    <Plus size={16} />
                  </button>
                </div>
                
                {formData.testsRequested.length > 0 && (
                  <div className="test-tags">
                    {formData.testsRequested.map((test, index) => (
                      <span key={index} className="test-tag">
                        {test}
                        <button 
                          type="button" 
                          className="remove-test"
                          onClick={() => removeTest(index)}
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <Plus size={16} /> Create Referral
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewReferralForm;
