import React, { useState } from 'react';
import { X, User, Pill, Calendar, FileText, Plus, Search } from 'lucide-react';
import './NewPrescriptionForm.css';

const NewPrescriptionForm = ({ onClose }) => {
  const [formData, setFormData] = useState({
    patient: '',
    date: new Date().toISOString().split('T')[0],
    medications: [
      { name: '', dosage: '', frequency: '', duration: '' }
    ]
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleMedicationChange = (index, e) => {
    const { name, value } = e.target;
    const updatedMedications = [...formData.medications];
    updatedMedications[index] = {
      ...updatedMedications[index],
      [name]: value
    };
    setFormData(prev => ({
      ...prev,
      medications: updatedMedications
    }));
  };

  const addMedication = () => {
    setFormData(prev => ({
      ...prev,
      medications: [
        ...prev.medications,
        { name: '', dosage: '', frequency: '', duration: '' }
      ]
    }));
  };

  const removeMedication = (index) => {
    const updatedMedications = formData.medications.filter((_, i) => i !== index);
    setFormData(prev => ({
      ...prev,
      medications: updatedMedications
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Prescription submitted:', formData);
    onClose();
  };

  return (
    <div className="new-prescription-form-overlay">
      <div className="new-prescription-form">
        <div className="form-header">
          <h3>New Prescription</h3>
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
          </div>

          <div className="form-section">
            <div className="section-header">
              <h4>Medications</h4>
              <button type="button" className="add-medication-btn" onClick={addMedication}>
                <Plus size={16} /> Add Medication
              </button>
            </div>

            {formData.medications.map((med, index) => (
              <div key={index} className="medication-card">
                <div className="medication-header">
                  <h5>Medication {index + 1}</h5>
                  {formData.medications.length > 1 && (
                    <button 
                      type="button" 
                      className="remove-medication"
                      onClick={() => removeMedication(index)}
                    >
                      Remove
                    </button>
                  )}
                </div>
                
                <div className="medication-grid">
                  <div className="form-group">
                    <label>Medication Name *</label>
                    <div className="input-with-icon">
                      <Pill size={16} className="input-icon" />
                      <input 
                        type="text" 
                        name="name"
                        value={med.name}
                        onChange={(e) => handleMedicationChange(index, e)}
                        placeholder="e.g., Amoxicillin"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Dosage *</label>
                    <input 
                      type="text" 
                      name="dosage"
                      value={med.dosage}
                      onChange={(e) => handleMedicationChange(index, e)}
                      placeholder="e.g., 500mg"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Frequency *</label>
                    <select 
                      name="frequency"
                      value={med.frequency}
                      onChange={(e) => handleMedicationChange(index, e)}
                      required
                    >
                      <option value="">Select frequency</option>
                      <option value="OD">Once daily (OD)</option>
                      <option value="BD">Twice daily (BD)</option>
                      <option value="TDS">Three times daily (TDS)</option>
                      <option value="QID">Four times daily (QID)</option>
                      <option value="PRN">As needed (PRN)</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Duration *</label>
                    <div className="input-with-icon">
                      <Calendar size={16} className="input-icon" />
                      <input 
                        type="text" 
                        name="duration"
                        value={med.duration}
                        onChange={(e) => handleMedicationChange(index, e)}
                        placeholder="e.g., 7 days"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label>Instructions</label>
                  <div className="input-with-icon">
                    <FileText size={16} className="input-icon" />
                    <input 
                      type="text" 
                      name="instructions"
                      value={med.instructions || ''}
                      onChange={(e) => handleMedicationChange(index, e)}
                      placeholder="Additional instructions..."
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <Plus size={16} /> Create Prescription
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewPrescriptionForm;
