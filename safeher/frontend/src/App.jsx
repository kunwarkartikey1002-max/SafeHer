import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Layout from './components/layout/Layout';
import ProtectedRoute from './components/layout/ProtectedRoute';
import Dashboard from './pages/Dashboard';
import LandingPage from './pages/LandingPage';
import LiveMap from './pages/LiveMap';

function App() {
  return (
    <BrowserRouter>
      <Toaster 
        position="top-right" 
        toastOptions={{
          style: {
            background: '#1E293B',
            color: '#fff',
            borderRadius: '12px',
          }
        }} 
      />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        
        <Route path="/login" element={<div className="p-8 text-center font-bold">Login Page (Pending implementation)</div>} />
        
        {/* Protected Dashboard Routes (Users) */}
        <Route element={<ProtectedRoute allowedRoles={['user', 'admin', 'police']} />}>
          <Route path="/dashboard" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="map" element={<LiveMap />} />
            <Route path="alerts" element={<div className="p-8 text-center text-xl font-bold">Alerts Page</div>} />
            <Route path="contacts" element={<div className="p-8 text-center text-xl font-bold">Contacts Page</div>} />
            <Route path="settings" element={<div className="p-8 text-center text-xl font-bold">Settings Page</div>} />
          </Route>
        </Route>
        
        {/* Protected Command Center Routes (Police/Admin) */}
        <Route element={<ProtectedRoute allowedRoles={['admin', 'police']} />}>
           <Route path="/police" element={<div className="p-8 text-center text-xl font-bold">Police Command Center</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
