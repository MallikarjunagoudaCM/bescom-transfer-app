import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { format } from 'date-fns';

const ROLES = [
  { value: 'office_admin', label: 'Office Admin (Vacancy Submission)' },
  { value: 'hr_corporate', label: 'HR Corporate (Full Access)' }
];

const UNIT_TYPES = ['section','subdivision','division','circle','zone','corporate'];

export default function UserManagement() {
  const [users, setUsers]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving]   = useState(false);
  const [filter, setFilter]   = useState({ role: '', search: '' });
  const [form, setForm] = useState({
    employeeId:'', name:'', email:'', phone:'', password:'',
    role:'office_admin', joiningDate:'', designation:'Admin Officer',
    group:'C', unitType:'section', zone:'', circle:'', division:'',
    subDivision:'', section:''
  });

  const load = () => {
    setLoading(true);
    api.get('/admin/users', { params: { role: filter.role, search: filter.search } })
      .then(r => setUsers(r.data.users || []))
      .catch(() => toast.error('Failed to load users'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [filter]);

  const handleCreate = async (e) => {
    e.preventDefault(); setSaving(true);
    try {
      const payload = {
        employeeId: form.employeeId, name: form.name, email: form.email,
        phone: form.phone, password: form.password, role: form.role,
        joiningDate: form.joiningDate, designation: form.designation, group: form.group,
        currentPosting: { zone: form.zone, circle: form.circle, division: form.division,
          subDivision: form.subDivision, section: form.section, postingSince: new Date().toISOString() },
        managedUnit: { unitType: form.unitType, zone: form.zone, circle: form.circle,
          division: form.division, subDivision: form.subDivision, section: form.section }
      };
      await api.post('/admin/create-officer', payload);
      toast.success(`${form.role === 'hr_corporate' ? 'HR Officer' : 'Office Admin'} created successfully`);
      setShowForm(false);
      setForm({ employeeId:'', name:'', email:'', phone:'', password:'', role:'office_admin',
        joiningDate:'', designation:'Admin Officer', group:'C',
        unitType:'section', zone:'', circle:'', division:'', subDivision:'', section:'' });
      load();
    } catch(err) {
      toast.error(err.response?.data?.message || 'Failed to create user');
    } finally { setSaving(false); }
  };

  const toggleActive = async (id, name) => {
    try {
      const r = await api.put(`/admin/users/${id}/toggle-active`);
      toast.success(`${name} ${r.data.isActive ? 'activated' : 'deactivated'}`);
      load();
    } catch { toast.error('Action failed'); }
  };

  const F = ({ label, name, type='text', required, half }) => (
    <div style={{ marginBottom:'12px', gridColumn: half ? 'span 1' : 'span 1' }}>
      <label style={{ display:'block', fontSize:'12px', fontWeight:'500', color:'#5F5E5A', marginBottom:'4px' }}>
        {label}{required && <span style={{ color:'#A32D2D' }}> *</span>}
      </label>
      <input type={type} value={form[name]} onChange={e => setForm(f => ({...f,[name]:e.target.value}))} required={required}
        style={{ width:'100%', padding:'8px 10px', border:'1.5px solid #D3D1C7', borderRadius:'7px', fontSize:'13px', boxSizing:'border-box', background:'#fff', color:'#2c2c2a' }} />
    </div>
  );

  const S = ({ label, name, options, required }) => (
    <div style={{ marginBottom:'12px' }}>
      <label style={{ display:'block', fontSize:'12px', fontWeight:'500', color:'#5F5E5A', marginBottom:'4px' }}>
        {label}{required && <span style={{ color:'#A32D2D' }}> *</span>}
      </label>
      <select value={form[name]} onChange={e => setForm(f => ({...f,[name]:e.target.value}))} required={required}
        style={{ width:'100%', padding:'8px 10px', border:'1.5px solid #D3D1C7', borderRadius:'7px', fontSize:'13px', background:'#fff', boxSizing:'border-box', color:'#2c2c2a' }}>
        {options.map(o => typeof o === 'string'
          ? <option key={o} value={o}>{o}</option>
          : <option key={o.value} value={o.value}>{o.label}</option>
        )}
      </select>
    </div>
  );

  const roleColor = (role) => ({
    hr_corporate: { bg:'#EEEDFE', color:'#3C3489' },
    office_admin: { bg:'#E1F5EE', color:'#085041' },
    employee:     { bg:'#F1EFE8', color:'#5F5E5A' }
  }[role] || { bg:'#F1EFE8', color:'#5F5E5A' });

  return (
    <div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'24px', flexWrap:'wrap', gap:'12px' }}>
        <div>
          <h1 style={{ fontSize:'22px', fontWeight:'700', color:'#2c2c2a', margin:'0 0 4px' }}>User Management</h1>
          <p style={{ color:'#888780', fontSize:'14px' }}>Create and manage HR officers and office admin accounts.</p>
        </div>
        <button onClick={() => setShowForm(s => !s)}
          style={{ background:'#534AB7', color:'#fff', border:'none', borderRadius:'8px', padding:'10px 20px', fontSize:'14px', fontWeight:'500', cursor:'pointer' }}>
          {showForm ? '✕ Cancel' : '+ Create Account'}
        </button>
      </div>

      {/* Create form */}
      {showForm && (
        <div style={{ background:'#fff', borderRadius:'14px', border:'1px solid #e8e6df', padding:'24px', marginBottom:'24px' }}>
          <h3 style={{ fontSize:'15px', fontWeight:'600', color:'#2c2c2a', margin:'0 0 18px' }}>New HR / Office Account</h3>
          <form onSubmit={handleCreate}>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0 16px' }}>
              <F label="Employee ID" name="employeeId" required />
              <F label="Full Name"   name="name"       required />
              <F label="Email"       name="email"  type="email" required />
              <F label="Phone"       name="phone"  type="tel"   required />
              <F label="Password"    name="password" type="password" required />
              <F label="Joining Date (BESCOM)" name="joiningDate" type="date" required />
              <S label="Role" name="role" required options={ROLES} />
              <S label="Unit Type (for office admin)" name="unitType" options={UNIT_TYPES} />
            </div>
            <p style={{ fontSize:'12px', color:'#888780', background:'#f1efe8', borderRadius:'6px', padding:'8px 12px', margin:'0 0 14px' }}>
              Set the Zone/Division/Section fields to match the unit this officer will manage vacancies for.
            </p>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:'0 12px' }}>
              <F label="Zone"        name="zone" />
              <F label="Circle"      name="circle" />
              <F label="Division"    name="division" />
              <F label="Sub-Division" name="subDivision" />
              <F label="Section"     name="section" />
            </div>
            <button type="submit" disabled={saving}
              style={{ marginTop:'8px', background:'#534AB7', color:'#fff', border:'none', borderRadius:'8px', padding:'10px 24px', fontSize:'14px', fontWeight:'500', cursor:'pointer', opacity:saving?0.7:1 }}>
              {saving ? 'Creating...' : 'Create Account'}
            </button>
          </form>
        </div>
      )}

      {/* Filter bar */}
      <div style={{ display:'flex', gap:'10px', marginBottom:'16px', flexWrap:'wrap' }}>
        <input value={filter.search} onChange={e => setFilter(f => ({...f, search:e.target.value}))}
          placeholder="Search by name or employee ID..."
          style={{ flex:1, minWidth:'200px', padding:'8px 12px', border:'1.5px solid #D3D1C7', borderRadius:'8px', fontSize:'13px', outline:'none' }} />
        <select value={filter.role} onChange={e => setFilter(f => ({...f, role:e.target.value}))}
          style={{ padding:'8px 12px', border:'1.5px solid #D3D1C7', borderRadius:'8px', fontSize:'13px', background:'#fff' }}>
          <option value="">All Roles</option>
          <option value="employee">Employee</option>
          <option value="office_admin">Office Admin</option>
          <option value="hr_corporate">HR Corporate</option>
        </select>
      </div>

      {/* Users table */}
      <div style={{ background:'#fff', borderRadius:'14px', border:'1px solid #e8e6df', overflow:'hidden' }}>
        {loading ? (
          <div style={{ padding:'40px', textAlign:'center', color:'#888780' }}>Loading users...</div>
        ) : users.length === 0 ? (
          <div style={{ padding:'40px', textAlign:'center', color:'#888780' }}>
            <p style={{ fontSize:'28px', marginBottom:'8px' }}>👤</p>
            <p style={{ fontWeight:'500' }}>No users found</p>
          </div>
        ) : (
          <div style={{ overflowX:'auto' }}>
            <table style={{ width:'100%', borderCollapse:'collapse', minWidth:'700px' }}>
              <thead>
                <tr style={{ background:'#f9f8f5' }}>
                  {['Employee','Employee ID','Role','Designation','Joining Date','Status','Action'].map(h => (
                    <th key={h} style={{ padding:'10px 14px', textAlign:'left', fontSize:'12px', fontWeight:'600', color:'#888780', textTransform:'uppercase', whiteSpace:'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {users.map((u, i) => {
                  const rc = roleColor(u.role);
                  return (
                    <tr key={u._id} style={{ borderTop:'1px solid #f1efe8', background: i%2===0?'#fff':'#fafaf8' }}>
                      <td style={{ padding:'12px 14px' }}>
                        <p style={{ fontWeight:'500', color:'#2c2c2a', margin:'0 0 2px', fontSize:'13px' }}>{u.name}</p>
                        <p style={{ fontSize:'11px', color:'#888780', margin:0 }}>{u.email}</p>
                      </td>
                      <td style={{ padding:'12px 14px', fontSize:'13px', color:'#5F5E5A', fontFamily:'monospace' }}>{u.employeeId}</td>
                      <td style={{ padding:'12px 14px' }}>
                        <span style={{ padding:'3px 8px', borderRadius:'4px', fontSize:'11px', fontWeight:'500', background:rc.bg, color:rc.color }}>
                          {u.role.replace(/_/g,' ')}
                        </span>
                      </td>
                      <td style={{ padding:'12px 14px', fontSize:'13px', color:'#5F5E5A' }}>{u.designation || '—'}</td>
                      <td style={{ padding:'12px 14px', fontSize:'13px', color:'#5F5E5A', whiteSpace:'nowrap' }}>
                        {u.joiningDate ? format(new Date(u.joiningDate), 'dd MMM yyyy') : '—'}
                      </td>
                      <td style={{ padding:'12px 14px' }}>
                        <span style={{ padding:'3px 8px', borderRadius:'20px', fontSize:'11px', fontWeight:'500',
                          background: u.isActive ? '#EAF3DE' : '#FCEBEB',
                          color:      u.isActive ? '#27500A'  : '#791F1F' }}>
                          {u.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td style={{ padding:'12px 14px' }}>
                        <button onClick={() => toggleActive(u._id, u.name)}
                          style={{ padding:'4px 12px', border:`1px solid ${u.isActive?'#A32D2D':'#3B6D11'}`,
                            borderRadius:'6px', fontSize:'12px', cursor:'pointer', background:'#fff',
                            color: u.isActive?'#A32D2D':'#3B6D11', fontWeight:'500' }}>
                          {u.isActive ? 'Deactivate' : 'Activate'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
