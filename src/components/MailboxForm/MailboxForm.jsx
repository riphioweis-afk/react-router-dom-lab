import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './MailboxForm.css';

const MailboxForm = ({ addBox }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    boxOwner: '',
    boxSize: 'Small'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addBox(formData);
    setFormData({
      boxOwner: '',
      boxSize: 'Small'
    });
    navigate('/mailboxes');
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="mailbox-form-container">
      <div className="form-card">
        <div className="form-header">
          <h1 className="form-title">📬 New Mailbox</h1>
          <p className="form-subtitle">Register a new PO Box with the post office</p>
        </div>
        
        <form onSubmit={handleSubmit} className="mailbox-form">
          <div className="form-group">
            <label htmlFor="boxOwner" className="form-label">
              Box Owner Name
            </label>
            <input
              type="text"
              id="boxOwner"
              name="boxOwner"
              value={formData.boxOwner}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter owner's name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="boxSize" className="form-label">
              Box Size
            </label>
            <select
              id="boxSize"
              name="boxSize"
              value={formData.boxSize}
              onChange={handleChange}
              className="form-select"
            >
              <option value="Small">Small</option>
              <option value="Medium">Medium</option>
              <option value="Large">Large</option>
            </select>
          </div>

          <button type="submit" className="form-submit-btn">
            Create Mailbox
          </button>
        </form>
      </div>
    </div>
  );
};

export default MailboxForm;