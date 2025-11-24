import React, { useState } from 'react';
import { X, Building, MapPin, Phone, Mail, Link as LinkIcon, Server, Plus } from 'lucide-react';
import './AddFacilityForm.css';

const facilityTypes = [
  { id: 'hospital', name: 'Hospital' },
  { id: 'clinic', name: 'Clinic' },
  { id: 'lab', name: 'Laboratory' },
  { id: 'pharmacy', name: 'Pharmacy' },
  { id: 'insurance', name: 'Insurance Company' },
  { id: 'other', name: 'Other' },
];

const systemTypes = [
  { id: 'openhim', name: 'OpenHIM' },
  { id: 'fhir', name: 'FHIR' },
  { id: 'lims', name: 'LIMS' },
  { id: 'erx', name: 'eRx' },
  { id: 'emr', name: 'EMR' },
  { id: 'insurance', name: 'Insurance' },
  { id: 'claims', name: 'Claims' },
  { id: 'billing', name: 'Billing' },
];

const AddFacilityForm = ({ onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    address: '',
    city: '',
    district: '',
    country: 'Uganda',
    phone: '',
    email: '',
    website: '',
    contactPerson: '',
    contactPhone: '',
    contactEmail: '',
    linkedSystems: [],
    status: 'active',
    notes: '',
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' 
        ? checked
          ? [...prev.linkedSystems, value]
          : prev.linkedSystems.filter(system => system !== value)
        : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, you would validate the form here
    onSave({
      ...formData,
      // Generate a mock ID for the new facility
      id: `FAC-${Math.floor(10000 + Math.random() * 90000)}`
    });
  };

  return (
    <div className="modal-overlay">
      <div className="add-facility-modal">
        <div className="modal-header">
          <h3>Register New Facility</h3>
          <button onClick={onClose} className="close-button">
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="facility-form">
          <div className="form-section">
            <h4>Facility Information</h4>
            <div className="form-row">
              <div className="form-group">
                <label>Facility Name *</label>
                <div className="input-with-icon">
                  <Building size={16} className="input-icon" />
                  <input 
                    type="text" 
                    name="name" 
                    value={formData.name}
                    onChange={handleChange}
                    required 
                    placeholder="Enter facility name"
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Facility Type *</label>
                <div className="input-with-icon">
                  <Building size={16} className="input-icon" />
                  <select 
                    name="type" 
                    value={formData.type}
                    onChange={handleChange}
                    className="select-input"
                    required
                  >
                    <option value="">Select facility type</option>
                    {facilityTypes.map(type => (
                      <option key={type.id} value={type.id}>
                        {type.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Address</label>
                <div className="input-with-icon">
                  <MapPin size={16} className="input-icon" />
                  <input 
                    type="text" 
                    name="address" 
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Street address"
                  />
                </div>
              </div>
              <div className="form-group">
                <label>City/Town</label>
                <input 
                  type="text" 
                  name="city" 
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="City or town"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>District</label>
                <input 
                  type="text" 
                  name="district" 
                  value={formData.district}
                  onChange={handleChange}
                  placeholder="District"
                />
              </div>
              <div className="form-group">
                <label>Country</label>
                <input 
                  type="text" 
                  name="country" 
                  value={formData.country}
                  onChange={handleChange}
                  disabled
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h4>Contact Information</h4>
            <div className="form-row">
              <div className="form-group">
                <label>Phone Number</label>
                <div className="input-with-icon">
                  <Phone size={16} className="input-icon" />
                  <input 
                    type="tel" 
                    name="phone" 
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+256 XXX XXX XXX"
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Email</label>
                <div className="input-with-icon">
                  <Mail size={16} className="input-icon" />
                  <input 
                    type="email" 
                    name="email" 
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="facility@example.com"
                  />
                </div>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Website</label>
                <div className="input-with-icon">
                  <LinkIcon size={16} className="input-icon" />
                  <input 
                    type="url" 
                    name="website" 
                    value={formData.website}
                    onChange={handleChange}
                    placeholder="https://example.com"
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Status</label>
                <select 
                  name="status" 
                  value={formData.status}
                  onChange={handleChange}
                  className="select-input"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="pending">Pending Approval</option>
                </select>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h4>Primary Contact Person</h4>
            <div className="form-row">
              <div className="form-group">
                <label>Full Name</label>
                <input 
                  type="text" 
                  name="contactPerson" 
                  value={formData.contactPerson}
                  onChange={handleChange}
                  placeholder="John Doe"
                />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <div className="input-with-icon">
                  <Phone size={16} className="input-icon" />
                  <input 
                    type="tel" 
                    name="contactPhone" 
                    value={formData.contactPhone}
                    onChange={handleChange}
                    placeholder="+256 XXX XXX XXX"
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
                    name="contactEmail" 
                    value={formData.contactEmail}
                    onChange={handleChange}
                    placeholder="contact@example.com"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h4>Linked Systems</h4>
            <div className="systems-grid">
              {systemTypes.map(system => (
                <label key={system.id} className="system-checkbox">
                  <input
                    type="checkbox"
                    name="linkedSystems"
                    value={system.id}
                    checked={formData.linkedSystems.includes(system.id)}
                    onChange={handleChange}
                  />
                  <span className="checkmark"></span>
                  {system.name}
                </label>
              ))}
            </div>
          </div>

          <div className="form-section">
            <div className="form-group">
              <label>Notes</label>
              <textarea 
                name="notes" 
                value={formData.notes}
                onChange={handleChange}
                placeholder="Any additional notes or comments"
                rows="3"
              ></textarea>
            </div>
          </div>

          <div className="form-actions">
            <button type="button" onClick={onClose} className="cancel-button">
              Cancel
            </button>
            <button type="submit" className="submit-button">
              <Plus size={16} /> Add Facility
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddFacilityForm;
