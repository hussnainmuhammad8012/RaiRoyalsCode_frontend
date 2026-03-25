import React, { useState, useEffect } from 'react'
import { Search, Plus, Monitor, Smartphone, Trash2, Calendar, HardDrive } from 'lucide-react'
import api from '../api'
import SoftwareUpdateModal from '../components/SoftwareUpdateModal'

const SoftwareUpdates = () => {
  const [updates, setUpdates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchUpdates();
  }, []);

  const fetchUpdates = async () => {
    try {
      const response = await api.get('/admin/updates');
      setUpdates(response.data);
    } catch (err) {
      console.error('Error fetching updates:', err);
    } finally {
      setLoading(false);
    }
  };

  const deleteUpdate = async (id) => {
    if (!window.confirm('Are you sure you want to remove this update record?')) return;
    try {
      await api.delete(`/admin/updates/${id}`);
      fetchUpdates();
    } catch (err) {
      console.error('Error deleting update:', err);
    }
  };

  return (
    <div className="updates-page">
      <div className="animate-fade-in">
        <header className="page-header">
          <div>
            <h1>Software Updates</h1>
            <p>Deploy and manage software versions for clients.</p>
          </div>
          <button className="add-btn" onClick={() => setShowModal(true)}>
            <Plus size={18} /> Deploy Update
          </button>
        </header>

        <div className="updates-grid">
          {loading ? (
            <div className="loading-state glass">Loading updates...</div>
          ) : updates.length === 0 ? (
            <div className="empty-state glass">
              <HardDrive size={48} />
              <h3>No updates deployed yet</h3>
              <p>Click "Deploy Update" to upload your first software package.</p>
            </div>
          ) : (
            updates.map(update => (
              <div key={update._id} className="update-card glass">
                <div className="card-header">
                  <div className={`platform-icon ${update.platform}`}>
                    {update.platform === 'windows' ? <Monitor size={20} /> : <Smartphone size={20} />}
                  </div>
                  <div className="version-tag">v{update.version}</div>
                  <button className="delete-btn" onClick={() => deleteUpdate(update._id)}>
                    <Trash2 size={16} />
                  </button>
                </div>
                
                <div className="card-body">
                  <h3>{update.platform === 'windows' ? 'Windows POS' : 'Companion App'}</h3>
                  <div className="meta">
                    <Calendar size={14} />
                    <span>{new Date(update.createdAt).toLocaleDateString()}</span>
                  </div>
                  <p className="notes">{update.releaseNotes || 'No release notes provided.'}</p>
                </div>

                <div className="card-footer">
                  <div className="targets">
                    <strong>Targets:</strong> {update.targetClients.length === 0 ? 'All Clients' : `${update.targetClients.length} Clients`}
                  </div>
                  {update.isCritical && <span className="critical-badge">Critical</span>}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {showModal && (
        <SoftwareUpdateModal 
          onClose={() => setShowModal(false)} 
          onSuccess={fetchUpdates} 
        />
      )}

      <style>{`
        .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2.5rem; }
        .add-btn {
          display: flex; align-items: center; gap: 0.5rem;
          padding: 0.8rem 1.5rem; background: var(--primary); color: white;
          font-weight: 600; border-radius: 12px;
        }
        
        .updates-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1.5rem; }
        .update-card { border-radius: 20px; padding: 1.5rem; display: flex; flex-direction: column; gap: 1rem; }
        
        .card-header { display: flex; align-items: center; gap: 1rem; }
        .platform-icon { width: 40px; height: 40px; border-radius: 10px; display: flex; align-items: center; justify-content: center; }
        .platform-icon.windows { background: rgba(59, 130, 246, 0.1); color: #3b82f6; }
        .platform-icon.android { background: rgba(34, 197, 94, 0.1); color: #22c55e; }
        
        .version-tag { font-family: monospace; font-weight: 700; background: rgba(255,255,255,0.05); padding: 0.2rem 0.6rem; border-radius: 6px; color: var(--primary); }
        .delete-btn { margin-left: auto; color: var(--text-secondary); padding: 0.4rem; border-radius: 8px; }
        .delete-btn:hover { background: rgba(239, 68, 68, 0.1); color: var(--danger); }
        
        .card-body h3 { font-size: 1.1rem; margin-bottom: 0.3rem; }
        .meta { display: flex; align-items: center; gap: 0.5rem; font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 0.8rem; }
        .notes { font-size: 0.85rem; color: var(--text-secondary); line-height: 1.4; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
        
        .card-footer { margin-top: auto; display: flex; justify-content: space-between; align-items: center; padding-top: 1rem; border-top: 1px solid rgba(255,255,255,0.05); }
        .targets { font-size: 0.8rem; color: var(--text-secondary); }
        .critical-badge { font-size: 0.7rem; background: rgba(239, 68, 68, 0.1); color: var(--danger); padding: 0.2rem 0.5rem; border-radius: 4px; font-weight: 700; text-transform: uppercase; }
        
        .empty-state { grid-column: 1 / -1; padding: 4rem; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 1rem; color: var(--text-secondary); }
        .loading-state { grid-column: 1 / -1; padding: 3rem; text-align: center; color: var(--text-secondary); }
      `}</style>
    </div>
  )
}

export default SoftwareUpdates
