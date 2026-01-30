
import React from 'react';
import { User } from '../../types';
import { LogOut, User as UserIcon, Bell, Moon, Sun } from 'lucide-react';

interface NavigationProps {
  user: User;
  onLogout: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ user, onLogout, theme, onToggleTheme }) => {
  return (
    <nav className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 sticky top-0 z-40 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="h-10 w-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white text-xl font-bold shadow-lg">F</div>
          <span className="text-xl font-bold text-slate-900 dark:text-white hidden sm:block">FinTrack Pro</span>
        </div>

        <div className="flex items-center space-x-4">
          <button 
            onClick={onToggleTheme}
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-indigo-600 transition-all flex items-center justify-center relative w-10 h-10 overflow-hidden shadow-sm"
          >
            <div className={`absolute transition-all duration-500 transform ${theme === 'light' ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
              <Sun size={20} />
            </div>
            <div className={`absolute transition-all duration-500 transform ${theme === 'dark' ? 'translate-y-0 opacity-100' : '-translate-y-8 opacity-0'}`}>
              <Moon size={20} />
            </div>
          </button>

          <div className="h-8 w-px bg-slate-100 dark:bg-slate-800 mx-2"></div>

          <div className="flex items-center space-x-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold dark:text-white">{user.name}</p>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest">{user.role}</p>
            </div>
            <button 
              onClick={onLogout}
              className="p-2.5 bg-rose-50 dark:bg-rose-900/20 text-rose-600 rounded-xl hover:bg-rose-100 transition-all"
              title="Keluar"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
