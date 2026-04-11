import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const navLinks = {
  employee: [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/apply', label: 'Apply for Transfer' },
    { to: '/my-applications', label: 'My Applications' },
    { to: '/profile', label: 'Profile' }
  ],
  hr_corporate: [
    { to: '/hr/dashboard', label: 'Dashboard' },
    { to: '/hr/cycles', label: 'Transfer Cycles' },
    { to: '/hr/merit-list', label: 'Merit List' },
    { to: '/hr/vacancies', label: 'Vacancies' }
  ],
  office_admin: [
    { to: '/office/dashboard', label: 'Dashboard' },
    { to: '/office/vacancies', label: 'Submit Vacancies' }
  ]
};

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  //const [mobileOpen, setMobileOpen] = useState(false);

  const links = navLinks[user?.role] || [];

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <nav style={{ background:'#534AB7', color:'#fff', position:'sticky', top:0, zIndex:100, boxShadow:'0 2px 8px rgba(0,0,0,0.15)' }}>
      <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'0 20px', display:'flex', alignItems:'center', justifyContent:'space-between', height:'60px' }}>
        <Link to="/" style={{ display:'flex', alignItems:'center', gap:'10px', textDecoration:'none' }}>
          <div style={{ width:'32px', height:'32px', background:'rgba(255,255,255,0.2)', borderRadius:'8px', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:'700', fontSize:'14px', color:'#fff' }}>B</div>
          <span style={{ fontWeight:'700', fontSize:'16px', color:'#fff', letterSpacing:'-0.3px' }}>BESCOM Transfer Portal</span>
        </Link>

        {/* Desktop nav */}
        <div style={{ display:'flex', alignItems:'center', gap:'4px' }}>
          {links.map(l => (
            <Link key={l.to} to={l.to} style={{
              padding:'6px 14px', borderRadius:'6px', fontSize:'14px', fontWeight:'500', color:'#fff',
              textDecoration:'none', background: location.pathname === l.to ? 'rgba(255,255,255,0.2)' : 'transparent',
              transition:'background 0.15s'
            }}
              onMouseEnter={e => { if(location.pathname !== l.to) e.target.style.background='rgba(255,255,255,0.1)'; }}
              onMouseLeave={e => { if(location.pathname !== l.to) e.target.style.background='transparent'; }}
            >{l.label}</Link>
          ))}
          {user && (
            <div style={{ display:'flex', alignItems:'center', gap:'10px', marginLeft:'16px', paddingLeft:'16px', borderLeft:'1px solid rgba(255,255,255,0.2)' }}>
              <div style={{ textAlign:'right' }}>
                <div style={{ fontSize:'13px', fontWeight:'600', color:'#fff' }}>{user.name}</div>
                <div style={{ fontSize:'11px', color:'rgba(255,255,255,0.7)' }}>Group {user.group} · {user.employeeId}</div>
              </div>
              <button onClick={handleLogout} style={{ padding:'6px 14px', borderRadius:'6px', border:'1px solid rgba(255,255,255,0.3)', background:'transparent', color:'#fff', fontSize:'13px', cursor:'pointer' }}>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
