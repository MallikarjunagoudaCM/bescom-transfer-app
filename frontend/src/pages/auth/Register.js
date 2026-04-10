import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import { getZones, getCircles, getDivisions, getSubDivisions, getSections } from '../../utils/hierarchy';

const DESIGNATIONS_C = ['Junior Engineer','Assistant Engineer','Senior Assistant Engineer','Executive Engineer'];
const DESIGNATIONS_D = ['Junior Lineman','Lineman','Senior Lineman','Meter Reader','Helper'];

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    employeeId:'', name:'', email:'', phone:'', password:'', confirmPassword:'',
    dateOfBirth:'', joiningDate:'', designation:'', group:'C',
    zone:'', circle:'', division:'', subDivision:'', section:'', postingSince:''
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const Field = ({ label, name, type='text', required, children }) => (
    <div style={{ marginBottom:'14px' }}>
      <label style={{ display:'block', fontSize:'13px', fontWeight:'500', color:'#5F5E5A', marginBottom:'5px' }}>
        {label}{required && <span style={{ color:'#A32D2D' }}> *</span>}
      </label>
      {children || (
        <input type={type} value={form[name]} onChange={e => set(name, e.target.value)} required={required}
          style={{ width:'100%', padding:'9px 12px', border:'1.5px solid #D3D1C7', borderRadius:'8px', fontSize:'14px', outline:'none', boxSizing:'border-box' }} />
      )}
    </div>
  );

  const Sel = ({ label, name, options, required, onChange }) => (
    <div style={{ marginBottom:'14px' }}>
      <label style={{ display:'block', fontSize:'13px', fontWeight:'500', color:'#5F5E5A', marginBottom:'5px' }}>
        {label}{required && <span style={{ color:'#A32D2D' }}> *</span>}
      </label>
      <select value={form[name]} onChange={e => { set(name, e.target.value); onChange && onChange(e.target.value); }} required={required}
        style={{ width:'100%', padding:'9px 12px', border:'1.5px solid #D3D1C7', borderRadius:'8px', fontSize:'14px', outline:'none', background:'#fff', boxSizing:'border-box' }}>
        <option value="">— Select —</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) { toast.error('Passwords do not match'); return; }
    setLoading(true);
    try {
      const payload = {
        employeeId: form.employeeId, name: form.name, email: form.email, phone: form.phone,
        password: form.password, dateOfBirth: form.dateOfBirth, joiningDate: form.joiningDate,
        designation: form.designation, group: form.group,
        currentPosting: { zone: form.zone, circle: form.circle, division: form.division,
          subDivision: form.subDivision, section: form.section, postingSince: form.postingSince }
      };
      await register(payload);
      toast.success('Registration successful! Welcome.');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight:'100vh', background:'linear-gradient(135deg,#534AB7 0%,#3C3489 100%)', display:'flex', alignItems:'center', justifyContent:'center', padding:'20px' }}>
      <div style={{ background:'#fff', borderRadius:'16px', padding:'36px', width:'100%', maxWidth:'540px', boxShadow:'0 20px 60px rgba(0,0,0,0.15)' }}>
        <div style={{ textAlign:'center', marginBottom:'28px' }}>
          <h1 style={{ fontSize:'20px', fontWeight:'700', color:'#2c2c2a' }}>Employee Registration</h1>
          <p style={{ fontSize:'13px', color:'#888780', marginTop:'4px' }}>Step {step} of 2 — {step===1?'Personal Details':'Current Posting'}</p>
          {/* Progress */}
          <div style={{ display:'flex', gap:'6px', marginTop:'12px', justifyContent:'center' }}>
            {[1,2].map(s => <div key={s} style={{ height:'4px', width:'60px', borderRadius:'2px', background: s<=step ? '#534AB7' : '#D3D1C7', transition:'background 0.2s' }} />)}
          </div>
        </div>

        <form onSubmit={step === 1 ? (e) => { e.preventDefault(); setStep(2); } : handleSubmit}>
          {step === 1 && (
            <>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0 14px' }}>
                <Field label="Employee ID" name="employeeId" required />
                <Field label="Full Name" name="name" required />
                <Field label="Email Address" name="email" type="email" required />
                <Field label="Phone Number" name="phone" type="tel" required />
                <Field label="Date of Birth" name="dateOfBirth" type="date" required />
                <Field label="Date of Joining BESCOM" name="joiningDate" type="date" required />
              </div>
              <Sel label="Employee Group" name="group" required options={['C','D']} onChange={v => set('group', v)} />
              <Sel label="Designation" name="designation" required
                options={form.group==='C' ? DESIGNATIONS_C : DESIGNATIONS_D}
                onChange={v => set('designation', v)} />
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0 14px' }}>
                <Field label="Password" name="password" type="password" required />
                <Field label="Confirm Password" name="confirmPassword" type="password" required />
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <p style={{ fontSize:'13px', color:'#0C447C', background:'#E6F1FB', padding:'10px 14px', borderRadius:'8px', marginBottom:'16px' }}>
                Select your <strong>current posting</strong> location from the hierarchy below.
              </p>
              <Sel label="Zone" name="zone" required options={getZones()} onChange={v => { set('zone',v); set('circle',''); set('division',''); set('subDivision',''); set('section',''); }} />
              <Sel label="Circle" name="circle" required options={getCircles(form.zone)} onChange={v => { set('circle',v); set('division',''); set('subDivision',''); set('section',''); }} />
              <Sel label="Division" name="division" required options={getDivisions(form.zone,form.circle)} onChange={v => { set('division',v); set('subDivision',''); set('section',''); }} />
              <Sel label="Sub-Division" name="subDivision" required options={getSubDivisions(form.zone,form.circle,form.division)} onChange={v => { set('subDivision',v); set('section',''); }} />
              <Sel label="Section" name="section" required options={getSections(form.zone,form.circle,form.division,form.subDivision)} />
              <Field label="Posting Since (date you joined this posting)" name="postingSince" type="date" required />
            </>
          )}

          <div style={{ display:'flex', gap:'10px', marginTop:'8px' }}>
            {step === 2 && <button type="button" onClick={() => setStep(1)} style={{ flex:1, padding:'11px', border:'1.5px solid #534AB7', borderRadius:'8px', color:'#534AB7', background:'#fff', fontSize:'14px', fontWeight:'500', cursor:'pointer' }}>Back</button>}
            <button type="submit" disabled={loading} style={{ flex:2, padding:'11px', background:'#534AB7', color:'#fff', border:'none', borderRadius:'8px', fontSize:'14px', fontWeight:'600', cursor:'pointer', opacity: loading ? 0.7 : 1 }}>
              {step===1 ? 'Next →' : (loading ? 'Registering...' : 'Complete Registration')}
            </button>
          </div>
        </form>

        <p style={{ textAlign:'center', marginTop:'16px', fontSize:'13px', color:'#5F5E5A' }}>
          Already registered? <Link to="/login" style={{ color:'#534AB7', fontWeight:'500' }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}
