import { useState, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, Settings, LogOut, Loader2, Flag, ToggleRight, UserPlus, LogIn } from "lucide-react";

const API_URL = "http://localhost:5000/api";

function App() {
  const [view, setView] = useState("login"); // login, signup, dashboard
  const [token, setToken] = useState(localStorage.getItem("adminToken"));
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("adminUser")));
  const [organizations, setOrganizations] = useState([]);
  const [flags, setFlags] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", password: "", organization: "", feature_key: "", enabled: true });

  useEffect(() => {
    if (token) {
      setView("dashboard");
      fetchFlags();
    } else {
      fetchOrganizations();
    }
  }, [token]);

  const fetchOrganizations = async () => {
    try {
      const res = await axios.get(`${API_URL}/superadmin/organizations`);
      setOrganizations(res.data);
    } catch (err) { console.error(err); }
  };

  const fetchFlags = async () => {
    try {
      const res = await axios.get(`${API_URL}/features`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setFlags(res.data);
    } catch (err) { console.error(err); }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(`${API_URL}/admin/signup`, formData);
      setView("login");
      alert("Registration successful! Please login.");
    } catch (err) { alert(err.response?.data?.msg || "Signup failed"); }
    finally { setLoading(false); }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post(`${API_URL}/admin/login`, { email: formData.email, password: formData.password });
      setToken(res.data.token);
      setUser(res.data.user);
      localStorage.setItem("adminToken", res.data.token);
      localStorage.setItem("adminUser", JSON.stringify(res.data.user));
      setView("dashboard");
    } catch (err) { alert(err.response?.data?.msg || "Login failed"); }
    finally { setLoading(false); }
  };

  const handleLogout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");
    setView("login");
  };

  const createFlag = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(`${API_URL}/features`, { 
        feature_key: formData.feature_key, 
        enabled: formData.enabled 
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setFormData({ ...formData, feature_key: "" });
      fetchFlags();
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const toggleFlag = async (id, currentStatus) => {
    try {
      const flag = flags.find(f => f._id === id);
      await axios.post(`${API_URL}/features`, { 
        feature_key: flag.feature_key, 
        enabled: !currentStatus 
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchFlags();
    } catch (err) { console.error(err); }
  };

  const deleteFlag = async (id) => {
    try {
      await axios.delete(`${API_URL}/features/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchFlags();
    } catch (err) { console.error(err); }
  };

  if (view === "login" || view === "signup") {
    return (
      <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '90vh' }}>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-card" style={{ width: '100%', maxWidth: '450px' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>{view === "login" ? "Welcome Back" : "Partner Signup"}</h1>
            <p style={{ color: 'var(--text-muted)' }}>Organization Administration Console</p>
          </div>

          <form onSubmit={view === "login" ? handleLogin : handleSignup}>
            {view === "signup" && (
              <>
                <div className="input-group">
                  <label>Full Name</label>
                  <input placeholder="John Doe" onChange={e => setFormData({...formData, name: e.target.value})} required />
                </div>
                <div className="input-group">
                  <label>Organization</label>
                  <select onChange={e => setFormData({...formData, organization: e.target.value})} required>
                    <option value="">Select Organization</option>
                    {organizations.map(org => <option key={org._id} value={org._id}>{org.name}</option>)}
                  </select>
                </div>
              </>
            )}
            <div className="input-group">
              <label>Email</label>
              <input type="email" placeholder="admin@acme.com" onChange={e => setFormData({...formData, email: e.target.value})} required />
            </div>
            <div className="input-group">
              <label>Password</label>
              <input type="password" placeholder="••••••••" onChange={e => setFormData({...formData, password: e.target.value})} required />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
              {loading ? <Loader2 className="animate-spin" /> : (view === "login" ? <LogIn size={18} /> : <UserPlus size={18} />)}
              {view === "login" ? " Sign In" : " Create Account"}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            {view === "login" ? "Don't have an admin account?" : "Already have an account?"}
            <button onClick={() => setView(view === "login" ? "signup" : "login")} style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontWeight: 600, marginLeft: '0.5rem' }}>
              {view === "login" ? "Sign Up" : "Sign In"}
            </button>
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="container">
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Control Panel</h1>
          <p style={{ color: 'var(--text-muted)' }}>Managing flags for Org ID: <span style={{ color: 'var(--primary)', fontSize: '0.8rem' }}>{user?.organization}</span></p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
           <div className="badge badge-primary" style={{ display: 'flex', alignItems: 'center' }}>{user?.name}</div>
           <button onClick={handleLogout} className="btn btn-outline"><LogOut size={18} /> Logout</button>
        </div>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '350px 1fr', gap: '2rem' }}>
        <div className="glass-card">
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Plus size={20} /> New Feature</h2>
          <form onSubmit={createFlag}>
            <div className="input-group">
              <label>Feature Key (Unique)</label>
              <input placeholder="e.g. DARK_MODE" value={formData.feature_key} onChange={e => setFormData({...formData, feature_key: e.target.value})} required />
            </div>
            <div className="input-group" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <label style={{ marginBottom: 0 }}>Initial State</label>
              <label className="toggle-switch">
                <input type="checkbox" checked={formData.enabled} onChange={e => setFormData({...formData, enabled: e.target.checked})} />
                <span className="slider"></span>
              </label>
            </div>
            <button className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
              {loading ? <Loader2 className="animate-spin" /> : "Deploy Flag"}
            </button>
          </form>
        </div>

        <div className="glass-card">
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Flag size={20} /> Feature Flags</h2>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Feature Key</th>
                  <th>Status</th>
                  <th>Toggle</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {flags.map(flag => (
                  <tr key={flag._id}>
                    <td style={{ fontWeight: 600 }}>{flag.feature_key}</td>
                    <td>
                      <span className={`badge ${flag.enabled ? 'badge-success' : 'badge-danger'}`}>
                        {flag.enabled ? "Enabled" : "Disabled"}
                      </span>
                    </td>
                    <td>
                      <label className="toggle-switch">
                        <input type="checkbox" checked={flag.enabled} onChange={() => toggleFlag(flag._id, flag.enabled)} />
                        <span className="slider"></span>
                      </label>
                    </td>
                    <td>
                      <button className="btn btn-danger" style={{ padding: '0.5rem' }} onClick={() => deleteFlag(flag._id)}>
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
                {flags.length === 0 && (
                  <tr><td colSpan="4" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>No feature flags defined.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
