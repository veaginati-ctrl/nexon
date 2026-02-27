import React from 'react';
import { motion } from 'motion/react';
import { LayoutDashboard, Briefcase, Factory, ShieldCheck, Truck, Headphones, FileText, Settings, LogOut, Search, Bell, User } from 'lucide-react';
import { NotificationProvider, useNotify } from './components/NotificationProvider';
import Login from './views/Login';
import Dashboard from './views/Dashboard';
import Projects from './views/Projects';
import Production from './views/Production';
import Quality from './views/Quality';
import SupplyChain from './views/SupplyChain';
import Service from './views/Service';
import Collaboration from './views/Collaboration';
import Documents from './views/Documents';
import Admin from './views/Admin';

import { User as UserType } from './types';

type View = 'dashboard' | 'projects' | 'production' | 'quality' | 'supply' | 'service' | 'collaboration' | 'documents' | 'admin';

function AppContent() {
  const [user, setUser] = React.useState<UserType | null>(null);
  const [currentView, setCurrentView] = React.useState<View>('dashboard');
  const { notify } = useNotify();

  if (!user) {
    return <Login onLogin={setUser} />;
  }

  const handleLogout = () => {
    setUser(null);
    notify('Logged out successfully', 'info');
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'projects', label: 'Projects & NPI', icon: Briefcase },
    { id: 'production', label: 'Production', icon: Factory },
    { id: 'quality', label: 'Quality', icon: ShieldCheck },
    { id: 'supply', label: 'Supply Chain', icon: Truck },
    { id: 'service', label: 'After-Sales', icon: Headphones },
    { id: 'collaboration', label: 'Collaboration', icon: User },
    { id: 'documents', label: 'Documents', icon: FileText },
  ];

  if (user.role === 'Admin') {
    navItems.push({ id: 'admin', label: 'Admin', icon: Settings });
  }

  return (
    <div className="flex h-screen bg-zinc-50 text-zinc-600 font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-zinc-200 flex flex-col">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-zinc-900 tracking-tight">Enterprise</span>
        </div>

        <nav className="flex-1 px-4 space-y-1 mt-4 overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id as View)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                currentView === item.id
                  ? 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                  : 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100'
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 mt-auto border-t border-zinc-200">
          <div className="flex items-center gap-3 px-4 py-3 mb-2">
            <div className="w-8 h-8 rounded-full bg-zinc-100 flex items-center justify-center border border-zinc-200">
              <User className="w-4 h-4 text-zinc-500" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-zinc-900 truncate">{user.name}</p>
              <p className="text-xs text-zinc-500 truncate">{user.role}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-all"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-zinc-200 flex items-center justify-between px-8">
          <div className="flex-1 max-w-xl relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Global search..."
              className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-2 pl-10 pr-4 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              onKeyDown={(e) => e.key === 'Enter' && notify(`Searching for: ${(e.target as HTMLInputElement).value}`, 'info')}
            />
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => notify('No new notifications', 'info')}
              className="p-2 text-zinc-400 hover:text-zinc-900 relative"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-emerald-500 rounded-full border-2 border-white" />
            </button>
            <div className="h-8 w-px bg-zinc-200 mx-2" />
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 px-3 py-2 text-zinc-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all text-sm font-bold"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </header>

        {/* View Content */}
        <div className="flex-1 overflow-y-auto bg-zinc-50">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            {currentView === 'dashboard' && <Dashboard user={user} />}
            {currentView === 'projects' && <Projects />}
            {currentView === 'production' && <Production />}
            {currentView === 'quality' && <Quality />}
            {currentView === 'supply' && <SupplyChain />}
            {currentView === 'service' && <Service />}
            {currentView === 'collaboration' && <Collaboration />}
            {currentView === 'documents' && <Documents />}
            {currentView === 'admin' && <Admin />}
          </motion.div>
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <NotificationProvider>
      <AppContent />
    </NotificationProvider>
  );
}
