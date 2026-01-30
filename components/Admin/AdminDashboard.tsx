
import React, { useState, useEffect } from 'react';
import { User, Transaction, UserRole } from '../../types';
import { Users, Activity, ShieldAlert, Trash2, Search } from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      const token = localStorage.getItem('fintrack_token');
      try {
        const response = await fetch('http://localhost:8080/api/admin/users', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (response.ok) {
          const data = await response.json();
          setUsers(data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-sm border dark:border-slate-800 flex items-center space-x-4">
          <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 rounded-2xl"><Users size={28} /></div>
          <div>
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Total Pengguna</p>
            <h3 className="text-2xl font-bold dark:text-white">{users.length}</h3>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border dark:border-slate-800 overflow-hidden">
        <div className="p-6 border-b dark:border-slate-800 flex items-center justify-between">
          <h4 className="font-bold dark:text-white">Manajemen Pengguna</h4>
          <input
            type="text"
            placeholder="Cari user..."
            className="px-4 py-2 rounded-xl border dark:bg-slate-800 dark:border-slate-700 dark:text-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500 text-xs font-bold uppercase">
              <tr>
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Saldo</th>
                <th className="px-6 py-4">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y dark:divide-slate-800">
              {filteredUsers.map(u => (
                <tr key={u.id}>
                  <td className="px-6 py-4 dark:text-white">{u.name}<br/><span className="text-xs text-slate-400">{u.email}</span></td>
                  <td className="px-6 py-4 dark:text-white">Rp {parseInt(u.balance as any).toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 rounded-lg text-xs font-bold uppercase">{u.role}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
