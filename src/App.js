
import React, { useEffect } from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';
import Frontend from './pages/Frontendpage';
import Backend from './pages/Backendpage';
import Android from './pages/Android';
import IOS from './pages/ios';
import DsaPage from './pages/dsapage';
import CProgPage from './pages/CProgPage';
import LinuxPage from './pages/Linux';
import CPPage from './pages/CPpage';
import CPPPage from './pages/CPPpage';
import Semster1 from './pages/semseter1page';
import Semster2 from './pages/semster2page';
import Semster3 from './pages/semster3page';
import Semster4 from './pages/semster4page';
import Semster5 from './pages/semster5page';

const AppRoutes = () => {
  const location = useLocation();

  useEffect(() => {
    const protectedRoutes = [
      '/dashboard',
      '/resources/frontend',
      '/resources/backend',
      '/resources/android',
      '/resources/ios',
      '/resources/dsa',
      '/resources/cp',
      '/resources/c++',
      '/resources/cprog',
      '/resources/linux',
      '/mca/sem1',
      '/mca/sem2',
      '/mca/sem3',
      '/mca/sem4',
      '/mca/sem5',
    ];

    const prevPath = sessionStorage.getItem('prevPath');

    // 👇 If user lands on home from a protected route, clear login
    if (location.pathname === '/' && protectedRoutes.includes(prevPath)) {
      sessionStorage.removeItem('userId');
    }

    // Save current path as previous path for next render
    sessionStorage.setItem('prevPath', location.pathname);
  }, [location]);

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
       <Route
        path="/resources/cprog"
        element={
          <ProtectedRoute>
            <CProgPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/resources/linux"
        element={
          <ProtectedRoute>
            <LinuxPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/resources/frontend"
        element={
          <ProtectedRoute>
            <Frontend />
          </ProtectedRoute>
        }
      />
      <Route
        path="/resources/backend"
        element={
          <ProtectedRoute>
            <Backend />
          </ProtectedRoute>
        }
      />
      <Route
        path="/resources/android"
        element={
          <ProtectedRoute>
            <Android />
          </ProtectedRoute>
        }
      />
      <Route
        path="/resources/ios"
        element={
          <ProtectedRoute>
            <IOS />
          </ProtectedRoute>
        }
      />
      <Route
        path="/resources/dsa"
        element={
          <ProtectedRoute>
            <DsaPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/resources/cp"
        element={
          <ProtectedRoute>
            <CPPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/resources/c++"
        element={
          <ProtectedRoute>
            <CPPPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/mca/sem1"
        element={
          <ProtectedRoute>
            <Semster1 />
          </ProtectedRoute>
        }
      />
      <Route
        path="/mca/sem2"
        element={
          <ProtectedRoute>
            <Semster2 />
          </ProtectedRoute>
        }
      />
      <Route
        path="/mca/sem3"
        element={
          <ProtectedRoute>
            <Semster3 />
          </ProtectedRoute>
        }
      />
      <Route
        path="/mca/sem4"
        element={
          <ProtectedRoute>
            <Semster4 />
          </ProtectedRoute>
        }
      />
      <Route
        path="/mca/sem5"
        element={
          <ProtectedRoute>
            <Semster5 />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

export default App;
