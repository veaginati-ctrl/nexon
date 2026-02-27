import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Lock, User, ShieldCheck } from 'lucide-react';
import { useNotify } from '../components/NotificationProvider';

interface LoginProps {
  onLogin: (user: { id: string; name: string; role: 'Admin' | 'User'; email: string }) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { notify } = useNotify();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Dummy credentials
    if (email === 'admin@enterprise.com' && password === 'admin123') {
      onLogin({ 
        id: 'USR-001',
        name: 'Admin User', 
        role: 'Admin',
        email: 'admin@enterprise.com'
      });
      notify('Welcome back, Admin', 'success');
    } else if (email === 'user@enterprise.com' && password === 'user123') {
      onLogin({ 
        id: 'USR-002',
        name: 'Standard User', 
        role: 'User',
        email: 'user@enterprise.com'
      });
      notify('Login successful', 'success');
    } else {
      notify('Invalid credentials. Try admin@enterprise.com / admin123', 'error');
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white border border-zinc-200 rounded-2xl p-8 shadow-2xl"
      >
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center border border-emerald-100">
            <ShieldCheck className="w-8 h-8 text-emerald-600" />
          </div>
        </div>
        
        <h1 className="text-2xl font-bold text-zinc-900 text-center mb-2 tracking-tight">Enterprise Portal</h1>
        <p className="text-zinc-500 text-center mb-8 text-sm">Sign in to access your dashboard</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">Email Address</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-3 pl-10 pr-4 text-zinc-900 placeholder:text-zinc-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all"
                placeholder="name@company.com"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-3 pl-10 pr-4 text-zinc-900 placeholder:text-zinc-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-xl transition-colors shadow-lg shadow-emerald-500/20"
          >
            Sign In
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-zinc-100">
          <p className="text-xs text-zinc-400 text-center font-medium">
            Demo: admin@enterprise.com / admin123
          </p>
        </div>
      </motion.div>
    </div>
  );
}
