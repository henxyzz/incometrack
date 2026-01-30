
import React, { useState, useEffect } from 'react';
import { User, Transaction, TransactionType, CATEGORIES } from '../../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Plus, ArrowUpRight, ArrowDownRight, Wallet, History, TrendingUp, Filter, Search } from 'lucide-react';

interface DashboardProps {
  user: User;
  onSetUser: (user: User) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onSetUser }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState<string>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const [formData, setFormData] = useState({
    amount: '',
    type: TransactionType.EXPENSE,
    category: CATEGORIES[0],
    note: ''
  });

  const fetchTransactions = async () => {
    const token = localStorage.getItem('fintrack_token');
    try {
      const response = await fetch('http://localhost:8080/api/transactions', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setTransactions(data);
      }
    } catch (err) {
      console.error('Gagal mengambil transaksi:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const income = transactions.filter(t => t.type === TransactionType.INCOME).reduce((acc, t) => acc + parseInt(t.amount as any), 0);
  const expense = transactions.filter(t => t.type === TransactionType.EXPENSE).reduce((acc, t) => acc + parseInt(t.amount as any), 0);

  const filteredTransactions = transactions.filter(t => {
    const matchType = filterType === 'all' || t.type === filterType;
    const matchCategory = filterCategory === 'all' || t.category === filterCategory;
    return matchType && matchCategory;
  });

  const sortedForChart = [...transactions].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  const chartData = [];
  let currentBal = user.balance - (income - expense);
  sortedForChart.forEach(t => {
    currentBal += (t.type === TransactionType.INCOME ? parseInt(t.amount as any) : -parseInt(t.amount as any));
    chartData.push({
      name: new Date(t.date).toLocaleDateString('id-ID', { day: '2-digit', month: 'short' }),
      balance: currentBal
    });
  });

  const handleAddTransaction = async (e: React.FormEvent) => {
    e.preventDefault();
    const amountNum = parseFloat(formData.amount);
    if (isNaN(amountNum) || amountNum <= 0) return;

    const token = localStorage.getItem('fintrack_token');
    try {
      const response = await fetch('http://localhost:8080/api/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ type: formData.type, amount: amountNum, category: formData.category, note: formData.note }),
      });

      if (response.ok) {
        const newTx = await response.json();
        setTransactions([newTx, ...transactions]);
        const newBalance = formData.type === TransactionType.INCOME ? user.balance + amountNum : user.balance - amountNum;
        onSetUser({ ...user, balance: newBalance });
        setIsModalOpen(false);
        setFormData({ amount: '', type: TransactionType.EXPENSE, category: CATEGORIES[0], note: '' });
      }
    } catch (err) {
      alert('Gagal menyimpan transaksi.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-indigo-600 p-6 rounded-3xl text-white shadow-xl relative overflow-hidden">
          <div className="flex justify-between items-start mb-4 relative z-10">
            <div className="p-2 bg-white/20 rounded-xl"><Wallet size={24} /></div>
            <button onClick={() => setIsModalOpen(true)} className="p-2 bg-white text-indigo-600 rounded-xl hover:bg-slate-50 transition-all shadow-lg active:scale-95"><Plus size={24} /></button>
          </div>
          <p className="text-white/80 text-sm font-medium">Total Saldo</p>
          <h3 className="text-3xl font-bold">Rp {user.balance.toLocaleString()}</h3>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-sm border dark:border-slate-800 flex items-center space-x-4">
          <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded-2xl"><ArrowUpRight size={28} /></div>
          <div><p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Pemasukan</p><h3 className="text-2xl font-bold dark:text-white">Rp {income.toLocaleString()}</h3></div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-sm border dark:border-slate-800 flex items-center space-x-4">
          <div className="p-4 bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400 rounded-2xl"><ArrowDownRight size={28} /></div>
          <div><p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Pengeluaran</p><h3 className="text-2xl font-bold dark:text-white">Rp {expense.toLocaleString()}</h3></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-sm border dark:border-slate-800">
          <h4 className="font-bold dark:text-white flex items-center gap-2 mb-6"><TrendingUp size={20} className="text-indigo-600" /> Tren Saldo</h4>
          <div className="h-64"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" opacity={0.1} /><XAxis dataKey="name" tick={{fill: '#64748b', fontSize: 11}} axisLine={false} tickLine={false} /><YAxis hide /><Tooltip /><Area type="monotone" dataKey="balance" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.1} strokeWidth={3} /></AreaChart></ResponsiveContainer></div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-sm border dark:border-slate-800 flex flex-col">
          <h4 className="font-bold dark:text-white mb-6 flex items-center gap-2"><History size={20} className="text-indigo-600" /> Riwayat & Filter</h4>
          <div className="grid grid-cols-2 gap-2 mb-6">
            <select value={filterType} onChange={(e) => setFilterType(e.target.value)} className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 text-xs font-bold rounded-xl border-none focus:ring-2 focus:ring-indigo-500 dark:text-white"><option value="all">Semua Tipe</option><option value={TransactionType.INCOME}>Pemasukan</option><option value={TransactionType.EXPENSE}>Pengeluaran</option></select>
            <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)} className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 text-xs font-bold rounded-xl border-none focus:ring-2 focus:ring-indigo-500 dark:text-white"><option value="all">Semua Kategori</option>{CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}</select>
          </div>
          <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
            {filteredTransactions.map((t) => (
              <div key={t.id} className="flex items-center justify-between p-3.5 hover:bg-slate-50 dark:hover:bg-slate-800/60 rounded-2xl transition-all animate-fadeIn">
                <div className="flex items-center space-x-3">
                  <div className={`p-2.5 rounded-xl ${t.type === TransactionType.INCOME ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>{t.type === TransactionType.INCOME ? <ArrowUpRight size={18} /> : <ArrowDownRight size={18} />}</div>
                  <div><p className="text-sm font-bold dark:text-white">{t.category}</p><p className="text-[10px] text-slate-400 uppercase tracking-wider">{new Date(t.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}</p></div>
                </div>
                <p className={`text-sm font-black ${t.type === TransactionType.INCOME ? 'text-emerald-600' : 'text-rose-600'}`}>{parseInt(t.amount as any).toLocaleString()}</p>
              </div>
            ))}
            {filteredTransactions.length === 0 && <p className="text-center text-slate-400 py-10">Tidak ada data.</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
