import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

export default function Login() {
  const { login } = useAuth();
  const navigate  = useNavigate();
  const [form, setForm] = useState({ employeeId: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(form.employeeId, form.password);
      toast.success(`Welcome back, ${user.name}!`);
      if (user.role === 'hr_corporate')   return navigate('/hr/dashboard');
      if (user.role === 'office_admin')   return navigate('/office/dashboard');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed. Check credentials.');
    } finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight:'100vh', background:'linear-gradient(135deg,#534AB7 0%,#3C3489 100%)', display:'flex', alignItems:'center', justifyContent:'center', padding:'20px' }}>
      <div style={{ background:'#fff', borderRadius:'16px', padding:'40px', width:'100%', maxWidth:'420px', boxShadow:'0 20px 60px rgba(0,0,0,0.15)' }}>
        <div style={{ textAlign:'center', marginBottom:'32px' }}>
          <div style={{ width:'56px', height:'56px', background:'#534AB7', borderRadius:'14px', display:'inline-flex', alignItems:'center', justifyContent:'center', fontSize:'24px', fontWeight:'800', color:'#fff', marginBottom:'16px' }}>B</div>
          <h1 style={{ fontSize:'22px', fontWeight:'700', color:'#2c2c2a', margin:'0 0 4px' }}>BESCOM Transfer Portal</h1>
          <p style={{ fontSize:'14px', color:'#888780' }}>Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom:'16px' }}>
            <label style={{ display:'block', fontSize:'13px', fontWeight:'500', color:'#5F5E5A', marginBottom:'6px' }}>Employee ID</label>
            <input value={form.employeeId} onChange={e => setForm(f=>({...f, employeeId: e.target.value}))}
              placeholder="e.g. EMP001234" required
              style={{ width:'100%', padding:'10px 14px', border:'1.5px solid #D3D1C7', borderRadius:'8px', fontSize:'14px', outline:'none', boxSizing:'border-box' }} />
          </div>
          <div style={{ marginBottom:'24px' }}>
            <label style={{ display:'block', fontSize:'13px', fontWeight:'500', color:'#5F5E5A', marginBottom:'6px' }}>Password</label>
            <input type="password" value={form.password} onChange={e => setForm(f=>({...f, password: e.target.value}))}
              placeholder="Enter your password" required
              style={{ width:'100%', padding:'10px 14px', border:'1.5px solid #D3D1C7', borderRadius:'8px', fontSize:'14px', outline:'none', boxSizing:'border-box' }} />
          </div>
          <button type="submit" disabled={loading}
            style={{ width:'100%', padding:'12px', background:'#534AB7', color:'#fff', border:'none', borderRadius:'8px', fontSize:'15px', fontWeight:'600', cursor:'pointer', opacity: loading ? 0.7 : 1 }}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p style={{ textAlign:'center', marginTop:'20px', fontSize:'14px', color:'#5F5E5A' }}>
          New employee?{' '}
          <Link to="/register" style={{ color:'#534AB7', fontWeight:'500' }}>Register here</Link>
        </p>
      </div>
    </div>
  );
}
