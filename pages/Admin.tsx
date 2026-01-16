
import React, { useState, useEffect, useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { 
  getStoredBookings, 
  updateBookingStatus, 
  getStoredUsers, 
  getStoredServices,
  saveService,
  updateService,
  deleteService,
  getAppSettings,
  saveAppSettings,
  updateUser
} from '../services/db';
import { Service, ServiceCategory, AppSettings, Booking, User } from '../types';
import { AuthContext } from '../App';

type AdminTab = 'overview' | 'bookings' | 'services' | 'users' | 'settings';

const Admin: React.FC = () => {
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [settings, setSettings] = useState<AppSettings>(getAppSettings());

  const [isServiceFormOpen, setIsServiceFormOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [serviceFormData, setServiceFormData] = useState<Partial<Service>>({});

  useEffect(() => {
    refreshData();
  }, []);

  const refreshData = () => {
    setBookings(getStoredBookings().sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    setServices(getStoredServices());
    setAllUsers(getStoredUsers());
    setSettings(getAppSettings());
  };

  if (!user || user.role !== 'admin') return <Navigate to="/login" />;

  const handleStatusUpdate = (id: string, newStatus: any) => {
    updateBookingStatus(id, newStatus);
    refreshData();
  };

  const handleOpenServiceForm = (service?: Service) => {
    if (service) {
      setEditingService(service);
      setServiceFormData(service);
    } else {
      setEditingService(null);
      setServiceFormData({
        name: '',
        category: ServiceCategory.DOCUMENT,
        price: 0,
        unit: 'per page',
        icon: '📄',
        description: '',
        longDescription: '',
        process: ['Consultation', 'Execution'],
        documents: ['None'],
        timeRequired: '1 Day',
        isActive: true
      });
    }
    setIsServiceFormOpen(true);
  };

  const handleSaveService = (e: React.FormEvent) => {
    e.preventDefault();
    const serviceToSave = {
      ...serviceFormData,
      id: editingService ? editingService.id : Math.random().toString(36).substr(2, 9)
    } as Service;

    if (editingService) {
      updateService(serviceToSave);
    } else {
      saveService(serviceToSave);
    }

    refreshData();
    setIsServiceFormOpen(false);
  };

  const handleDeleteService = (id: string) => {
    if (window.confirm('Delete this service permanently?')) {
      deleteService(id);
      refreshData();
    }
  };

  const handleToggleUserBlock = (targetUser: User) => {
    updateUser({ ...targetUser, isBlocked: !targetUser.isBlocked });
    refreshData();
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    saveAppSettings(settings);
    alert('Settings updated successfully!');
    refreshData();
  };

  const revenue = bookings.reduce((acc, curr) => curr.status === 'Completed' ? acc + curr.amount : acc, 0);
  const pendingRevenue = bookings.reduce((acc, curr) => (curr.status !== 'Completed' && curr.status !== 'Cancelled') ? acc + curr.amount : acc, 0);

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-slate-50 dark:bg-slate-950">
      <aside className="lg:w-72 bg-white dark:bg-slate-900 border-r border-black/5 dark:border-white/5 p-6 space-y-8 lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] overflow-y-auto">
        <div className="space-y-1">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4 ml-3">Menu</p>
          {[
            { id: 'overview', icon: '📊', label: 'Overview' },
            { id: 'bookings', icon: '📋', label: 'Bookings' },
            { id: 'services', icon: '🛠️', label: 'Services' },
            { id: 'users', icon: '👤', label: 'Users' },
            { id: 'settings', icon: '⚙️', label: 'Settings' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as AdminTab)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl font-bold text-sm transition ${
                activeTab === item.id 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' 
                : 'text-slate-500 hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </div>

        <div className="pt-8 border-t border-black/5 dark:border-white/5">
          <div className="bg-indigo-50 dark:bg-indigo-900/10 p-4 rounded-2xl border border-indigo-100 dark:border-indigo-900/30">
            <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400 mb-1">Quick Stat</p>
            <p className="text-xl font-black">₹{revenue.toLocaleString()}</p>
            <p className="text-[10px] text-slate-500 mt-1 uppercase font-black">Life-time Revenue</p>
          </div>
        </div>
      </aside>

      <main className="flex-1 p-6 lg:p-12 space-y-12 overflow-x-hidden">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-3xl font-black capitalize">{activeTab} <span className="gradient-text">Module</span></h1>
            <p className="text-slate-500 font-medium">Managing Vishwakarma Computers HQ</p>
          </div>
          {activeTab === 'services' && (
            <button 
              onClick={() => handleOpenServiceForm()}
              className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black text-xs uppercase tracking-widest transition shadow-xl shadow-indigo-600/30"
            >
              Create Service
            </button>
          )}
        </header>

        {activeTab === 'overview' && (
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: 'Total Sales', val: `₹${revenue}`, color: 'indigo' },
                { label: 'Pending Payout', val: `₹${pendingRevenue}`, color: 'amber' },
                { label: 'Active Users', val: allUsers.length, color: 'emerald' },
                { label: 'Active Tasks', val: bookings.filter(b => b.status === 'In Progress').length, color: 'fuchsia' },
              ].map((stat, i) => (
                <div key={i} className="glass p-8 rounded-[2.5rem] border border-black/5 dark:border-white/10 space-y-4">
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{stat.label}</p>
                  <p className="text-3xl font-black">{stat.val}</p>
                </div>
              ))}
            </div>

            <div className="glass p-8 rounded-[3rem] border border-black/5 dark:border-white/10">
              <h3 className="text-xl font-bold mb-8">Weekly Performance</h3>
              <div className="flex items-end gap-2 h-48">
                {[45, 80, 55, 90, 70, 60, 100].map((h, i) => (
                  <div key={i} className="flex-1 group relative">
                    <div 
                      className="w-full bg-indigo-600/20 hover:bg-indigo-600 transition-all rounded-t-xl" 
                      style={{ height: `${h}%` }}
                    ></div>
                    <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-bold text-slate-400">Day {i+1}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'bookings' && (
          <div className="glass rounded-[2.5rem] overflow-hidden border border-black/5 dark:border-white/10">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-black/5 dark:bg-white/5 text-[10px] font-black uppercase tracking-widest text-slate-500">
                    <th className="px-8 py-5">Ref ID</th>
                    <th className="px-8 py-5">Service</th>
                    <th className="px-8 py-5">Date</th>
                    <th className="px-8 py-5">Amount</th>
                    <th className="px-8 py-5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5 dark:divide-white/5">
                  {bookings.map(b => (
                    <tr key={b.id} className="hover:bg-black/5 dark:hover:bg-white/[0.02] transition">
                      <td className="px-8 py-5 font-mono text-xs font-bold text-indigo-600">#{b.id.substr(0, 6)}</td>
                      <td className="px-8 py-5">
                        <p className="font-bold">{b.serviceName}</p>
                        <p className="text-xs text-slate-500">{b.userName || 'Anonymous'}</p>
                      </td>
                      <td className="px-8 py-5 text-sm text-slate-600">{b.date}</td>
                      <td className="px-8 py-5 font-black">₹{b.amount}</td>
                      <td className="px-8 py-5">
                        <select 
                          value={b.status}
                          onChange={(e) => handleStatusUpdate(b.id, e.target.value)}
                          className={`text-[10px] font-black uppercase tracking-widest border-none bg-indigo-50 dark:bg-indigo-900/20 px-3 py-1.5 rounded-full cursor-pointer focus:ring-2 focus:ring-indigo-500 ${
                            b.status === 'Completed' ? 'text-emerald-500' : 'text-indigo-600'
                          }`}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Approved">Approved</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Completed">Completed</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'services' && (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {services.map(s => (
              <div key={s.id} className={`glass p-8 rounded-[2.5rem] border border-black/5 dark:border-white/10 flex flex-col transition-all ${!s.isActive && 'opacity-50 grayscale'}`}>
                <div className="flex justify-between items-start mb-6">
                  <span className="text-5xl">{s.icon}</span>
                  <div className="flex gap-2">
                    <button onClick={() => handleOpenServiceForm(s)} className="p-3 glass rounded-2xl hover:bg-black/5 transition text-lg">✏️</button>
                    <button onClick={() => handleDeleteService(s.id)} className="p-3 glass rounded-2xl hover:bg-rose-500/10 text-rose-500 transition text-lg">🗑️</button>
                  </div>
                </div>
                <h3 className="text-xl font-bold">{s.name}</h3>
                <p className="text-xs text-slate-500 uppercase font-black tracking-widest mt-1">{s.category}</p>
                <div className="mt-8 flex items-baseline gap-2">
                  <span className="text-3xl font-black">₹{s.price}</span>
                  <span className="text-slate-400 text-xs font-bold">/ {s.unit}</span>
                </div>
                {s.discountPrice && (
                  <p className="text-xs text-emerald-500 font-bold mt-1">Offer: ₹{s.discountPrice}</p>
                )}
                <div className="mt-auto pt-8 flex items-center gap-4">
                  <span className={`w-2 h-2 rounded-full ${s.isActive ? 'bg-emerald-500' : 'bg-rose-500'}`}></span>
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{s.isActive ? 'Live' : 'Hidden'}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'users' && (
          <div className="glass rounded-[2.5rem] overflow-hidden border border-black/5 dark:border-white/10">
             <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-black/5 dark:bg-white/5 text-[10px] font-black uppercase tracking-widest text-slate-500">
                    <th className="px-8 py-5">Name</th>
                    <th className="px-8 py-5">Email</th>
                    <th className="px-8 py-5">Role</th>
                    <th className="px-8 py-5">Status</th>
                    <th className="px-8 py-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5 dark:divide-white/5">
                  {allUsers.map(u => (
                    <tr key={u.id} className="hover:bg-black/5 dark:hover:bg-white/[0.02] transition">
                      <td className="px-8 py-5 font-bold">{u.name}</td>
                      <td className="px-8 py-5 text-sm">{u.email}</td>
                      <td className="px-8 py-5">
                        <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-md ${u.role === 'admin' ? 'bg-amber-500/10 text-amber-500' : 'bg-indigo-500/10 text-indigo-500'}`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="px-8 py-5">
                        {u.isBlocked ? (
                          <span className="text-rose-500 text-xs font-bold">Blocked</span>
                        ) : (
                          <span className="text-emerald-500 text-xs font-bold">Active</span>
                        )}
                      </td>
                      <td className="px-8 py-5 text-right">
                        <button 
                          onClick={() => handleToggleUserBlock(u)}
                          className={`text-xs font-black uppercase tracking-widest px-4 py-2 rounded-xl transition ${u.isBlocked ? 'bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20' : 'bg-rose-500/10 text-rose-500 hover:bg-rose-500/20'}`}
                        >
                          {u.isBlocked ? 'Unblock' : 'Block'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-3xl glass p-10 rounded-[3rem] border border-black/5 dark:border-white/10">
            <h3 className="text-2xl font-bold mb-8">System Configuration</h3>
            <form onSubmit={handleSaveSettings} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Café Name</label>
                  <input 
                    type="text" 
                    className="w-full px-5 py-3 glass border border-black/10 dark:border-white/10 rounded-2xl focus:border-indigo-500 transition"
                    value={settings.cafeName}
                    onChange={(e) => setSettings({...settings, cafeName: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Phone Number</label>
                  <input 
                    type="text" 
                    className="w-full px-5 py-3 glass border border-black/10 dark:border-white/10 rounded-2xl focus:border-indigo-500 transition"
                    value={settings.phone}
                    onChange={(e) => setSettings({...settings, phone: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Announcement Banner (Popup)</label>
                <textarea 
                  rows={3}
                  className="w-full px-5 py-3 glass border border-black/10 dark:border-white/10 rounded-2xl focus:border-indigo-500 transition"
                  value={settings.announcement}
                  onChange={(e) => setSettings({...settings, announcement: e.target.value})}
                ></textarea>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Full Office Address</label>
                <input 
                  type="text" 
                  className="w-full px-5 py-3 glass border border-black/10 dark:border-white/10 rounded-2xl focus:border-indigo-500 transition"
                  value={settings.address}
                  onChange={(e) => setSettings({...settings, address: e.target.value})}
                />
              </div>
              <button 
                type="submit"
                className="w-full py-5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-3xl font-black uppercase tracking-widest text-xs transition shadow-2xl shadow-indigo-600/30"
              >
                Sync All Settings
              </button>
            </form>
          </div>
        )}
      </main>

      {isServiceFormOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
          <div className="glass max-w-2xl w-full p-8 md:p-12 rounded-[3.5rem] border border-white/10 shadow-2xl space-y-10 my-8">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-black">{editingService ? 'Edit' : 'Create'} Service</h2>
              <button onClick={() => setIsServiceFormOpen(false)} className="w-12 h-12 flex items-center justify-center rounded-2xl hover:bg-white/10 transition text-2xl">✕</button>
            </div>
            <form onSubmit={handleSaveService} className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Name</label>
                <input required type="text" className="w-full px-6 py-4 glass border border-white/10 rounded-2xl" value={serviceFormData.name} onChange={(e) => setServiceFormData({...serviceFormData, name: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Category</label>
                <select className="w-full px-6 py-4 glass border border-white/10 rounded-2xl" value={serviceFormData.category} onChange={(e) => setServiceFormData({...serviceFormData, category: e.target.value as ServiceCategory})}>
                  {Object.values(ServiceCategory).map(cat => <option key={cat} value={cat} className="bg-slate-900">{cat}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Base Price (₹)</label>
                <input required type="number" className="w-full px-6 py-4 glass border border-white/10 rounded-2xl" value={serviceFormData.price} onChange={(e) => setServiceFormData({...serviceFormData, price: Number(e.target.value)})} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Icon (Emoji)</label>
                <input required type="text" className="w-full px-6 py-4 glass border border-white/10 rounded-2xl" value={serviceFormData.icon} onChange={(e) => setServiceFormData({...serviceFormData, icon: e.target.value})} />
              </div>
              <div className="col-span-full space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Status</label>
                <div className="flex gap-4">
                  <button type="button" onClick={() => setServiceFormData({...serviceFormData, isActive: true})} className={`flex-1 py-4 rounded-2xl font-bold border ${serviceFormData.isActive ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-white/10 hover:bg-white/5'}`}>Active</button>
                  <button type="button" onClick={() => setServiceFormData({...serviceFormData, isActive: false})} className={`flex-1 py-4 rounded-2xl font-bold border ${!serviceFormData.isActive ? 'bg-rose-600 border-rose-600 text-white' : 'border-white/10 hover:bg-white/5'}`}>Disabled</button>
                </div>
              </div>
              <div className="col-span-full">
                <button type="submit" className="w-full py-6 bg-indigo-600 hover:bg-indigo-700 text-white rounded-[2rem] font-black uppercase tracking-[0.2em] text-sm transition-all shadow-2xl shadow-indigo-600/40">
                  {editingService ? 'Update Service' : 'Confirm & Publish'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
