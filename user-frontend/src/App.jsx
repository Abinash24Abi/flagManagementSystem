import { useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { Search, CheckCircle, XCircle, Loader2, Cpu } from "lucide-react";

const API_URL = "http://localhost:5000/api/features/check";

function App() {
  const [orgId, setOrgId] = useState("");
  const [featureKey, setFeatureKey] = useState("");
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const checkStatus = async (e) => {
    e.preventDefault();
    if (!orgId || !featureKey) return;
    
    setLoading(true);
    setSearched(true);
    try {
      const res = await axios.get(`${API_URL}/${featureKey}/${orgId}`);
      setStatus(res.data.enabled);
    } catch (err) {
      console.error(err);
      setStatus(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checker-container">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card"
      >
        <div style={{ marginBottom: '2.5rem' }}>
          <div style={{ 
            background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(168, 85, 247, 0.2))', 
            width: '80px', height: '80px', borderRadius: '24px', 
            display: 'flex', alignItems: 'center', justifyContent: 'center', 
            margin: '0 auto 1.5rem' 
          }}>
            <Cpu size={40} color="#6366f1" />
          </div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.5rem' }}>Feature Checker</h1>
          <p style={{ color: 'var(--text-muted)' }}>Verify feature availability for your organization</p>
        </div>

        <form onSubmit={checkStatus}>
          <div className="input-group">
            <label>Organization ID</label>
            <input 
              placeholder="Enter Org ID" 
              value={orgId} 
              onChange={(e) => setOrgId(e.target.value)} 
              required 
            />
          </div>
          <div className="input-group">
            <label>Feature Key</label>
            <input 
              placeholder="e.g. BETA_ACCESS" 
              value={featureKey} 
              onChange={(e) => setFeatureKey(e.target.value)} 
              required 
            />
          </div>
          <button className="btn" disabled={loading}>
            {loading ? <Loader2 className="animate-spin" /> : <><Search size={18} /> Check Status</>}
          </button>
        </form>

        <AnimatePresence>
          {searched && !loading && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="result-card"
            >
              <p style={{ color: 'var(--text-muted)', marginBottom: '1rem', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase' }}>Current Status</p>
              {status ? (
                <div className="status-badge status-enabled">
                  <CheckCircle size={24} /> Enabled
                </div>
              ) : (
                <div className="status-badge status-disabled">
                  <XCircle size={24} /> Disabled
                </div>
              )}
              <p style={{ marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                Feature: <span style={{ color: 'white', fontWeight: 600 }}>{featureKey}</span>
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
      
      <p style={{ textAlign: 'center', marginTop: '2rem', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
        &copy; 2026 FeatureFlag SaaS. Secure & Multi-tenant.
      </p>
    </div>
  );
}

export default App;
