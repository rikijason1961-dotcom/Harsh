
import React, { useContext } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { getStoredBookings } from '../services/db';
import { AuthContext } from '../App';

const Dashboard: React.FC = () => {
  const { user } = useContext(AuthContext);
  const bookings = getStoredBookings()
    .filter(b => b.userId === user?.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  if (!user) return <Navigate to="/login" />;

  const stats = {
    total: bookings.length,
    completed: bookings.filter(b => b.status === 'Completed').length,
    pending: bookings.filter(b => b.status === 'Pending').length,
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl font-bold">Welcome back, <span className="gradient-text">{user.name}</span></h1>
          <p className="text-slate-600 dark:text-slate-400">Track your bookings and service history.</p>
        </div>
        <Link to="/booking" className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold transition shadow-lg shadow-indigo-600/20">
          New Booking
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass p-6 rounded-3xl border border-black/5 dark:border-white/10 space-y-2">
          <p className="text-slate-500 text-xs font-black uppercase tracking-widest">Total Bookings</p>
          <p className="text-4xl font-black">{stats.total}</p>
        </div>
        <div className="glass p-6 rounded-3xl border border-emerald-500/20 space-y-2">
          <p className="text-slate-500 text-xs font-black uppercase tracking-widest">Completed</p>
          <p className="text-4xl font-black text-emerald-600 dark:text-emerald-400">{stats.completed}</p>
        </div>
        <div className="glass p-6 rounded-3xl border border-amber-500/20 space-y-2">
          <p className="text-slate-500 text-xs font-black uppercase tracking-widest">Pending</p>
          <p className="text-4xl font-black text-amber-600 dark:text-amber-400">{stats.pending}</p>
        </div>
      </div>

      <div className="glass rounded-3xl overflow-hidden border border-black/5 dark:border-white/10 shadow-sm">
        <div className="p-6 border-b border-black/5 dark:border-white/5">
          <h3 className="text-xl font-bold">Booking History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-black/5 dark:bg-white/5 text-slate-600 dark:text-slate-400 text-sm font-bold">
                <th className="px-6 py-4">Service</th>
                <th className="px-6 py-4">Date & Time</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Reference</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5 dark:divide-white/5">
              {bookings.length > 0 ? bookings.map(booking => (
                <tr key={booking.id} className="hover:bg-black/5 dark:hover:bg-white/[0.02] transition">
                  <td className="px-6 py-4">
                    <div className="font-bold">{booking.serviceName}</div>
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400 text-sm">
                    {booking.date} at {booking.time}
                  </td>
                  <td className="px-6 py-4 font-black">₹{booking.amount}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      booking.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' :
                      booking.status === 'Pending' ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400' :
                      booking.status === 'Cancelled' ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400' :
                      'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'
                    }`}>
                      {booking.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right text-xs text-slate-500 font-mono">#{booking.id}</td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                    No bookings found. <Link to="/services" className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline">Book your first service!</Link>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
