
import React, { useState, useEffect } from 'react';
import { User, UserRole, Transaction } from './types';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import Dashboard from './components/User/Dashboard';
import AdminDashboard from './components/Admin/AdminDashboard';
import Navigation from './components/Common/Navigation';

const API_URL = 'http://localhost:8080/api';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isRegistering, setIsRegistering] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('fintrack_theme') as 'light' | 'dark') || 'light';
  });

  // Dark Mode Toggle logic
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('fintrack_theme', theme);
  }, [theme]);

  // Check login session on load
  useEffect(() => {
    const savedUser = localStorage.getItem('fintrack_user');
    const token = localStorage.getItem('fintrack_token');
    if (savedUser && token) {
      setCurrentUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const handleLoginSuccess = (user: User, token: string) => {
    setCurrentUser(user);
    localStorage.setItem('fintrack_user', JSON.stringify(user));
    localStorage.setItem('fintrack_token', token);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('fintrack_user');
    localStorage.removeItem('fintrack_token');
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
      <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-600 border-t-transparent"></div>
    </div>
  );

  if (!currentUser) {
    return isRegistering ? (
      <Register onToggle={() => setIsRegistering(false)} onRegisterSuccess={() => setIsRegistering(false)} />
    ) : (
      <Login onToggle={() => setIsRegistering(true)} onLoginSuccess={handleLoginSuccess} />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <Navigation 
        user={currentUser} 
        onLogout={handleLogout}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <main className="max-w-7xl mx-auto px-4 py-8">
        {currentUser.role === UserRole.ADMIN ? (
          <AdminDashboard />
        ) : (
          <Dashboard 
            user={currentUser} 
            onSetUser={setCurrentUser}
          />
        )}
      </main>
    </div>
  );
};

export default App;
