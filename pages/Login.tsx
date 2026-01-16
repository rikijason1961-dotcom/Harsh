
import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { getStoredUsers, saveUser } from '../services/db';
import { AuthContext } from '../App';

type AuthMode = 'user' | 'admin';

const Login: React.FC = () => {
  const [authMode, setAuthMode] = useState<AuthMode>('user');
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, login } = useContext(AuthContext);
  const redirect = searchParams.get('redirect') || '/';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    adminId: '',
    adminSecret: ''
  });

  // Purely reactive redirection to prevent "moved or deleted" routing errors
  useEffect(() => {
    if (user) {
      if (user.role === 'admin') navigate('/admin');
      else navigate(redirect === 'booking' ? '/booking' : '/dashboard');
    }
  }, [user, navigate, redirect]);

  const handleUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const users = getStoredUsers();

    if (isLogin) {
      const userFound = users.find(u => u.email === formData.email && u.role === 'user');
      if (userFound) {
        if (userFound.isBlocked) {
          setError('SECURITY ALERT: This account has been suspended by the administrator.');
          return;
        }
        login(userFound);
      } else {
        setError('AUTH ERROR: Invalid email or password sequence detected.');
      }
    } else {
      if (users.some(u => u.email === formData.email)) {
        setError('REGISTRY ERROR: An account with this email is already synchronized.');
        return;
      }

      const newUser = {
        id: Math.random().toString(36).substr(2, 9),
        name: formData.name,
        email: formData.email,
        role: 'user' as const
      };

      saveUser(newUser);
      login(newUser);
    }
  };

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    
    // Updated admin credentials to match new official email
    if (formData.adminId === 'tatisilwai.cafe@gmail.com' && formData.adminSecret === 'Riki@1234') {
      const adminUser = {
        id: 'admin-001',
        name: 'Super Admin',
        email: 'tatisilwai.cafe@gmail.com',
        role: 'admin' as const
      };
      login(adminUser);
    } else {
      setError('CRITICAL ACCESS ERROR: Unauthorized Administrative Terminal Attempt.');
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-20 min-h-[80vh] flex items-center">
      <div className={`w-full glass p-8 md:p-10 rounded-[3rem] border shadow-2xl transition-all duration-500 relative overflow-hidden ${
        authMode === 'admin' ? 'border-rose-500/20 bg-slate-950 shadow-rose-950/20' : 'border-black/5 dark:border-white/10'
      }`}>
        
        <div className={`absolute top-0 right-0 w-32 h-32 blur-3xl -z-10 transition-colors duration-500 ${
          authMode === 'admin' ? 'bg-rose-600/10' : 'bg-indigo-600/10'
        }`}></div>
        
        <div className="flex bg-black/5 dark:bg-white/5 p-1.5 rounded-2xl border border-black/5 dark:border-white/5 mb-8">
          <button 
            onClick={() => { setAuthMode('user'); setError(null); }}
            className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
              authMode === 'user' ? 'bg-white dark:bg-slate-800 shadow-md text-indigo-600' : 'text-slate-400'
            }`}
          >
            User Access
          </button>
          <button 
            onClick={() => { setAuthMode('admin'); setError(null); }}
            className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
              authMode === 'admin' ? 'bg-slate-900 dark:bg-slate-700 shadow-md text-rose-500' : 'text-slate-400'
            }`}
          >
            Admin Terminal
          </button>
        </div>

        {error && (
          <div className={`mb-6 p-4 rounded-2xl text-[10px] font-black uppercase tracking-widest animate-in slide-in-from-top-2 flex items-center gap-3 ${
            authMode === 'admin' ? 'bg-rose-500/10 text-rose-400' : 'bg-rose-50 text-rose-600'
          }`}>
            <span className="text-lg">⚠️</span>
            {error}
          </div>
        )}

        {authMode === 'user' ? (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="text-center">
              <h1 className="text-3xl font-black tracking-tight">{isLogin ? 'Login' : 'Join Us'}</h1>
              <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mt-2">
                Vishwakarma Computers Hub
              </p>
            </div>

            <form onSubmit={handleUserSubmit} className="space-y-4">
              {!isLogin && (
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Identity Name</label>
                  <input required type="text" className="w-full px-5 py-3.5 bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl focus:border-indigo-500 focus:outline-none transition font-bold" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                </div>
              )}
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Stream</label>
                <input required type="email" className="w-full px-5 py-3.5 bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl focus:border-indigo-500 focus:outline-none transition font-bold" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Secret Key</label>
                <input required type="password" className="w-full px-5 py-3.5 bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl focus:border-indigo-500 focus:outline-none transition font-bold" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} />
              </div>
              <button type="submit" className="w-full py-4.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black uppercase tracking-widest text-xs transition shadow-xl shadow-indigo-600/30">
                {isLogin ? 'Enter Workspace' : 'Sync Profile'}
              </button>
            </form>

            <div className="text-center pt-4 border-t border-black/5 dark:border-white/5">
              <button onClick={() => { setIsLogin(!isLogin); setError(null); }} className="text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-indigo-600 transition">
                {isLogin ? "New user? Create Entry" : "Existing user? Login"}
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-8 animate-in slide-in-from-bottom-4 fade-in duration-500">
            <div className="text-center">
              <div className="w-14 h-14 bg-rose-600/20 text-rose-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-rose-600/10">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h1 className="text-2xl font-black uppercase tracking-[0.3em] text-white">Restricted</h1>
              <p className="text-[10px] font-black text-rose-500/80 uppercase tracking-widest mt-2">Administrative Console</p>
            </div>

            <form onSubmit={handleAdminSubmit} className="space-y-6">
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] ml-1">Terminal ID</label>
                <input 
                  required 
                  type="email" 
                  className="w-full px-6 py-4 bg-white/5 border border-white/10 focus:border-rose-500 rounded-2xl focus:outline-none transition-all font-bold text-sm text-white" 
                  value={formData.adminId} 
                  onChange={(e) => setFormData({...formData, adminId: e.target.value})} 
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] ml-1">Access Pass</label>
                <input 
                  required 
                  type="password" 
                  className="w-full px-6 py-4 bg-white/5 border border-white/10 focus:border-rose-500 rounded-2xl focus:outline-none transition-all font-bold text-sm text-white" 
                  value={formData.adminSecret} 
                  onChange={(e) => setFormData({...formData, adminSecret: e.target.value})} 
                />
              </div>
              <button type="submit" className="w-full py-5 bg-rose-600 hover:bg-rose-700 text-white rounded-2xl font-black uppercase tracking-[0.4em] text-[10px] transition-all shadow-xl shadow-rose-900/40">
                Grant Access
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;
