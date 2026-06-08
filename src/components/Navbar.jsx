import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../context/ToastContext';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    showToast('Logged out successfully', 'info');
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-40 w-full glass-panel border-b border-white/5 py-4 px-6 md:px-12 flex justify-between items-center">
      <Link to="/" className="flex items-center gap-2">
        <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary-600 to-indigo-500 flex items-center justify-center text-white font-extrabold text-lg shadow-md shadow-primary-950/30">
          R
        </span>
        <span className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400 font-sans tracking-tight">
          CV.ai
        </span>
      </Link>

      <div className="flex items-center gap-6">
        {isAuthenticated ? (
          <>
            <Link
              to="/dashboard"
              className="text-sm font-semibold text-gray-300 hover:text-white transition-colors"
            >
              Dashboard
            </Link>
            <div className="hidden md:flex items-center gap-2 text-sm text-gray-400">
              <span>Hello,</span>
              <span className="font-semibold text-primary-400">{user?.name}</span>
            </div>
            <button
              onClick={handleLogout}
              className="py-2 px-4 rounded-lg text-xs font-bold border border-rose-500/30 text-rose-400 hover:bg-rose-500/10 transition-colors"
            >
              Sign Out
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="text-sm font-semibold text-gray-300 hover:text-white transition-colors"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="py-2.5 px-4 rounded-lg text-sm font-bold bg-primary-600 hover:bg-primary-500 text-white transition-all shadow-md shadow-primary-950/20 hover:scale-[1.02] active:scale-[0.98]"
            >
              Create Resume
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
