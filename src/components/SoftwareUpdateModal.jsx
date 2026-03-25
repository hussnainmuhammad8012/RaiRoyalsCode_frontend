import React, { useState, useEffect } from 'react';
import { X, Upload, Package, Globe, List, AlertTriangle } from 'lucide-react';
import api from '../api';

const SoftwareUpdateModal = ({ onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    version: '',
    platform: 'windows',
    releaseNotes: '',
    isCritical: false,
    targetClients: []
  });
  const [softwareFile, setSoftwareFile] = useState(null);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    try {
      const response = await api.get('/clients');
      setClients(response.data);
    } catch (err) {
      console.error('Error fetching clients:', err);
    }
  };

  const handleTargetToggle = (clientId) => {
    if (formData.targetClients.includes(clientId)) {
      setFormData({
        ...formData,
        targetClients: formData.targetClients.filter(id => id !== clientId)
      });
    } else {
      setFormData({
        ...formData,
        targetClients: [...formData.targetClients, clientId]
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!softwareFile) {
      setError('Please select a software file (MSIX or APK)');
      return;
    }

    setLoading(true);
    setError('');

    const data = new FormData();
    data.append('version', formData.version);
    data.append('platform', formData.platform);
    data.append('releaseNotes', formData.releaseNotes);
    data.append('isCritical', formData.isCritical);
    data.append('targetClients', JSON.stringify(formData.targetClients));
    data.append('softwareFile', softwareFile);

    try {
      await api.post('/admin/updates', data, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      onSuccess();
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to upload update');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content glass animate-scale-in">
        <div className="modal-header">
          <h3>Deploy New Update</h3>
          <button onClick={onClose}><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit}>
          {error && <div className="error-badge">{error}</div>}

          <div className="row">
            <div className="input-field">
              <label><Package size={16} /> Version</label>
              <input 
                type="text" 
                placeholder="e.g. 1.0.1" 
                value={formData.version}
                onChange={(e) => setFormData({...formData, version: e.target.value})}
                required
              />
            </div>

            <div className="input-field">
              <label><Globe size={16} /> Platform</label>
              <select 
                value={formData.platform}
                onChange={(e) => setFormData({...formData, platform: e.target.value})}
              >
                <option value="windows">Windows (MSIX)</option>
                <option value="android">Android (APK)</option>
              </select>
            </div>
          </div>

          <div className="input-field">
            <label><Upload size={16} /> Software File</label>
            <div className="file-input-container">
              <input 
                type="file" 
                id="softwareFile"
                accept={formData.platform === 'windows' ? '.msix,.exe,.zip' : '.apk'}
                onChange={(e) => setSoftwareFile(e.target.files[0])}
                style={{ display: 'none' }}
              />
              <label htmlFor="softwareFile" className="file-label">
                {softwareFile ? softwareFile.name : 'Click to select file...'}
              </label>
            </div>
          </div>

          <div className="input-field">
            <label><List size={16} /> Release Notes</label>
            <textarea 
              rows="3"
              placeholder="What's new in this version?" 
              value={formData.releaseNotes}
              onChange={(e) => setFormData({...formData, releaseNotes: e.target.value})}
            />
          </div>

          <div className="target-section">
            <label>Target Specific Clients (Optional)</label>
            <p className="hint">If none selected, update will be sent to ALL clients.</p>
            <div className="client-grid">
              {clients.map(client => (
                <div 
                  key={client._id} 
                  className={`client-chip ${formData.targetClients.includes(client._id) ? 'selected' : ''}`}
                  onClick={() => handleTargetToggle(client._id)}
                >
                  {client.storeName}
                </div>
              ))}
            </div>
          </div>

          <div className="checkbox-field">
            <input 
              type="checkbox" 
              id="isCritical"
              checked={formData.isCritical}
              onChange={(e) => setFormData({...formData, isCritical: e.target.checked})}
            />
            <label htmlFor="isCritical"><AlertTriangle size={16} /> Critical Update (Mandatory)</label>
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? 'Uploading Package...' : 'Deploy Update'}
          </button>
        </form>
      </div>

      <style>{`
        .modal-overlay {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(0, 0, 0, 0.8);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 100000;
        }
        .modal-content {
          width: 600px;
          max-height: 90vh;
          overflow-y: auto;
          padding: 2.5rem;
          background: var(--bg-card);
          border-radius: 32px;
        }
        .modal-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
        .modal-header h3 { font-size: 1.5rem; }
        
        form { display: flex; flex-direction: column; gap: 1.2rem; }
        .row { display: grid; grid-template-columns: 1fr 1fr; gap: 1.2rem; }
        .input-field { display: flex; flex-direction: column; gap: 0.6rem; }
        .input-field label { display: flex; align-items: center; gap: 0.5rem; font-size: 0.85rem; color: var(--text-secondary); }
        input, select, textarea {
          padding: 0.8rem 1rem;
          background: var(--bg-dark);
          border: 1px solid var(--border);
          border-radius: 12px;
          color: white;
          outline: none;
        }
        .file-label {
          padding: 1.5rem;
          border: 2px dashed var(--border);
          border-radius: 12px;
          text-align: center;
          cursor: pointer;
          color: var(--text-secondary);
          transition: 0.2s;
        }
        .file-label:hover { border-color: var(--primary); color: var(--primary); background: rgba(99,102,241,0.05); }
        
        .target-section label { font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 0.4rem; display: block; }
        .hint { font-size: 0.75rem; color: var(--text-secondary); margin-bottom: 0.8rem; opacity: 0.7; }
        .client-grid { display: flex; flex-wrap: wrap; gap: 0.6rem; max-height: 120px; overflow-y: auto; padding: 0.5rem; background: rgba(0,0,0,0.2); border-radius: 10px; }
        .client-chip {
          padding: 0.4rem 0.8rem;
          background: rgba(255,255,255,0.05);
          border-radius: 20px;
          font-size: 0.8rem;
          cursor: pointer;
          transition: 0.2s;
          border: 1px solid transparent;
        }
        .client-chip:hover { background: rgba(255,255,255,0.1); }
        .client-chip.selected { background: rgba(99,102,241,0.2); color: var(--primary); border-color: var(--primary); }
        
        .checkbox-field { display: flex; align-items: center; gap: 0.8rem; padding: 0.5rem 0; }
        .checkbox-field input { width: 18px; height: 18px; }
        .checkbox-field label { display: flex; align-items: center; gap: 0.5rem; font-size: 0.9rem; color: var(--text-secondary); cursor: pointer; }
        
        .submit-btn {
          margin-top: 1rem;
          padding: 1rem;
          background: var(--primary);
          color: white;
          font-weight: 700;
          border-radius: 14px;
        }
        .error-badge {
          padding: 0.8rem;
          background: rgba(239, 68, 68, 0.1);
          color: var(--danger);
          border-radius: 10px;
          font-size: 0.85rem;
          text-align: center;
        }
      `}</style>
    </div>
  );
};

export default SoftwareUpdateModal;
