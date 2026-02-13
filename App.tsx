import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout.tsx';
import LandingPage from './pages/LandingPage.tsx';
import Auth from './pages/Auth.tsx';
import DonorDashboard from './pages/DonorDashboard.tsx';
import NGODashboard from './pages/NGODashboard.tsx';
import VolunteerDashboard from './pages/VolunteerDashboard.tsx';
import Analytics from './pages/Analytics.tsx';
import { UserRole } from './types.ts';

const App = () => {
  const [userRole, setUserRole] = useState<UserRole>(null);

  const handleLogin = (role: UserRole) => {
    setUserRole(role);
  };

  const handleLogout = () => {
    setUserRole(null);
  };

  return (
    <HashRouter>
      <Layout userRole={userRole} onLogout={handleLogout}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/auth" element={<Auth onLogin={handleLogin} />} />
          <Route path="/analytics" element={<Analytics />} />
          
          <Route 
            path="/donor" 
            element={userRole === 'donor' ? <DonorDashboard /> : <Navigate to="/auth" />} 
          />
          <Route 
            path="/ngo" 
            element={userRole === 'ngo' ? <NGODashboard /> : <Navigate to="/auth" />} 
          />
          <Route 
            path="/volunteer" 
            element={userRole === 'volunteer' ? <VolunteerDashboard /> : <Navigate to="/auth" />} 
          />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;