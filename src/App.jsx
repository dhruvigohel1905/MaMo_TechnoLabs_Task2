import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ResumeEditor from './pages/ResumeEditor';
import ResumePreview from './pages/ResumePreview';

function App() {
  return (
    <Router>
      <ToastProvider>
        <AuthProvider>
          <div className="flex flex-col min-h-screen bg-[#0b0f19] text-[#f3f4f6]">
            <Navbar />
            <div className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute>
                      <Dashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/resume/new"
                  element={
                    <ProtectedRoute>
                      <ResumeEditor />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/resume/edit/:id"
                  element={
                    <ProtectedRoute>
                      <ResumeEditor />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/resume/preview/:id"
                  element={
                    <ProtectedRoute>
                      <ResumePreview />
                    </ProtectedRoute>
                  }
                />
              </Routes>
            </div>
          </div>
        </AuthProvider>
      </ToastProvider>
    </Router>
  );
}

export default App;
