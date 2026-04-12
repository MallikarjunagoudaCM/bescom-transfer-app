import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/layout/Layout';
import ProtectedRoute from './components/layout/ProtectedRoute';

// Auth
import Login    from './pages/auth/Login';
import Register from './pages/auth/Register';

// Employee
import Dashboard         from './pages/employee/Dashboard';
import ApplyTransfer     from './pages/employee/ApplyTransfer';
import MyApplications    from './pages/employee/MyApplications';
import ApplicationDetail from './pages/employee/ApplicationDetail';
import Profile           from './pages/employee/Profile';

// HR
import HRDashboard   from './pages/hr/HRDashboard';
import CycleManager  from './pages/hr/CycleManager';
import MeritList     from './pages/hr/MeritList';
import VacanciesView from './pages/hr/VacanciesView';

// Admin
import UserManagement from './pages/admin/UserManagement';

// Office
import OfficeDashboard from './pages/office/OfficeDashboard';

const NotFound = () => (
  <div style={{ textAlign:'center', padding:'80px 20px' }}>
    <p style={{ fontSize:'48px', marginBottom:'16px' }}>🔍</p>
    <h2 style={{ color:'#2c2c2a', marginBottom:'8px' }}>Page not found</h2>
    <a href="/" style={{ color:'#534AB7', fontWeight:'500' }}>← Go home</a>
  </div>
);

const Forbidden = () => (
  <div style={{ textAlign:'center', padding:'80px 20px' }}>
    <p style={{ fontSize:'48px', marginBottom:'16px' }}>🚫</p>
    <h2 style={{ color:'#2c2c2a', marginBottom:'8px' }}>Access Forbidden</h2>
    <p style={{ color:'#888780', marginBottom:'20px' }}>You don't have permission to view this page.</p>
    <a href="/" style={{ color:'#534AB7', fontWeight:'500' }}>← Go to Dashboard</a>
  </div>
);

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route path="/login"        element={<Login />} />
          <Route path="/register"     element={<Register />} />
          <Route path="/unauthorized" element={<Layout><Forbidden /></Layout>} />

          {/* Employee routes */}
          <Route path="/dashboard" element={
            <ProtectedRoute roles={['employee']}>
              <Layout><Dashboard /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/apply" element={
            <ProtectedRoute roles={['employee']}>
              <Layout><ApplyTransfer /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/my-applications" element={
            <ProtectedRoute roles={['employee']}>
              <Layout><MyApplications /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/application/:id" element={
            <ProtectedRoute roles={['employee','hr_corporate']}>
              <Layout><ApplicationDetail /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/profile" element={
            <ProtectedRoute roles={['employee']}>
              <Layout><Profile /></Layout>
            </ProtectedRoute>
          } />

          {/* HR routes */}
          <Route path="/hr/dashboard" element={
            <ProtectedRoute roles={['hr_corporate']}>
              <Layout><HRDashboard /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/hr/cycles" element={
            <ProtectedRoute roles={['hr_corporate']}>
              <Layout><CycleManager /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/hr/merit-list" element={
            <ProtectedRoute roles={['hr_corporate']}>
              <Layout><MeritList /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/hr/vacancies" element={
            <ProtectedRoute roles={['hr_corporate']}>
              <Layout><VacanciesView /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/hr/users" element={
            <ProtectedRoute roles={['hr_corporate']}>
              <Layout><UserManagement /></Layout>
            </ProtectedRoute>
          } />

          {/* Office Admin routes */}
          <Route path="/office/dashboard" element={
            <ProtectedRoute roles={['office_admin']}>
              <Layout><OfficeDashboard /></Layout>
            </ProtectedRoute>
          } />

          {/* Redirects */}
          <Route path="/"  element={<Navigate to="/login" replace />} />
          <Route path="*"  element={<Layout><NotFound /></Layout>} />
        </Routes>
        <Toaster
          position="top-right"
          toastOptions={{ duration:4000, style:{ borderRadius:'10px', fontSize:'14px' } }}
        />
      </BrowserRouter>
    </AuthProvider>
  );
}
