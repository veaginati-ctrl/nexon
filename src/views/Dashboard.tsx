import React from 'react';
import { motion } from 'motion/react';
import { Activity, AlertTriangle, CheckCircle2, Clock, TrendingUp, Users, Package, Shield, User as UserIcon, Mail, Fingerprint, Briefcase, Factory } from 'lucide-react';
import { MOCK_PROJECTS, MOCK_PRODUCTION, MOCK_QUALITY } from '../constants';
import { useNotify } from '../components/NotificationProvider';
import { User } from '../types';

interface DashboardProps {
  user: User;
}

export default function Dashboard({ user }: DashboardProps) {
  const { notify } = useNotify();

  const stats = [
    { label: 'Portfolio Health', value: '92%', icon: Activity, color: 'text-emerald-400', trend: '+2.4%' },
    { label: 'Active Projects', value: MOCK_PROJECTS.length.toString(), icon: Package, color: 'text-blue-400', trend: 'Steady' },
    { label: 'Open Quality Issues', value: MOCK_QUALITY.length.toString(), icon: AlertTriangle, color: 'text-orange-400', trend: '-12%' },
    { label: 'Compliance Rate', value: '100%', icon: Shield, color: 'text-purple-400', trend: 'Verified' },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <header className="mb-12 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold text-zinc-900 mb-2 tracking-tight">Executive Overview</h1>
          <p className="text-zinc-500">Real-time enterprise performance metrics</p>
        </div>
        <button 
          onClick={() => notify('Report export started...', 'success')}
          className="bg-white border border-zinc-200 text-zinc-900 px-4 py-2 rounded-xl font-bold hover:bg-zinc-50 transition-all shadow-sm"
        >
          Export Report
        </button>
      </header>

      {/* User Details Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 bg-white border border-zinc-200 rounded-2xl p-8 shadow-sm relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 p-8 opacity-5">
          <UserIcon className="w-32 h-32 text-zinc-900" />
        </div>
        
        <div className="flex flex-col md:flex-row items-start md:items-center gap-8 relative z-10">
          <div className="w-24 h-24 bg-emerald-50 rounded-2xl flex items-center justify-center border border-emerald-100 shadow-inner">
            <UserIcon className="w-12 h-12 text-emerald-600" />
          </div>
          
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-2xl font-bold text-zinc-900">{user.name}</h2>
              <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full uppercase tracking-wider">
                {user.role}
              </span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
              <div className="flex items-center gap-3 text-zinc-500">
                <div className="w-8 h-8 rounded-lg bg-zinc-50 flex items-center justify-center border border-zinc-100">
                  <Mail className="w-4 h-4 text-zinc-400" />
                </div>
                <div className="text-sm font-medium">{user.email}</div>
              </div>
              
              <div className="flex items-center gap-3 text-zinc-500">
                <div className="w-8 h-8 rounded-lg bg-zinc-50 flex items-center justify-center border border-zinc-100">
                  <Fingerprint className="w-4 h-4 text-zinc-400" />
                </div>
                <div className="text-sm font-medium">ID: {user.id}</div>
              </div>

              <div className="flex items-center gap-3 text-zinc-500">
                <div className="w-8 h-8 rounded-lg bg-zinc-50 flex items-center justify-center border border-zinc-100">
                  <Briefcase className="w-4 h-4 text-zinc-400" />
                </div>
                <div className="text-sm font-medium">Enterprise Nexus Portal</div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white border border-zinc-200 p-6 rounded-2xl relative overflow-hidden group shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <stat.icon className={`w-6 h-6 ${stat.color.replace('400', '600')}`} />
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest bg-zinc-50 px-2 py-1 rounded">Real-time</span>
            </div>
            <div className="text-3xl font-bold text-zinc-900 mb-1">{stat.value}</div>
            <div className="flex items-center justify-between">
              <div className="text-sm text-zinc-500 font-medium">{stat.label}</div>
              <div className="text-xs font-bold text-emerald-600">{stat.trend}</div>
            </div>
            <div className="absolute bottom-0 left-0 h-1 bg-emerald-500/10 group-hover:bg-emerald-500/30 transition-all" style={{ width: '100%' }} />
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-zinc-900">Production Yield Trends</h2>
              <TrendingUp className="w-5 h-5 text-zinc-400" />
            </div>
            <div className="h-64 flex items-end gap-2">
              {MOCK_PRODUCTION.map((line, i) => (
                <div key={i} className="flex-1 bg-emerald-50 rounded-t relative group">
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: `${line.yield}%` }}
                    className="absolute bottom-0 left-0 right-0 bg-emerald-500 rounded-t transition-all group-hover:bg-emerald-600"
                  />
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-zinc-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20">
                    {line.name}: {line.yield}%
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-4 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
              <span>{MOCK_PRODUCTION[0].name}</span>
              <span>{MOCK_PRODUCTION[Math.floor(MOCK_PRODUCTION.length / 2)].name}</span>
              <span>{MOCK_PRODUCTION[MOCK_PRODUCTION.length - 1].name}</span>
            </div>
          </div>

          <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-zinc-900">Live Production Status</h2>
              <Factory className="w-5 h-5 text-zinc-400" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {MOCK_PRODUCTION.slice(0, 4).map((line) => (
                <div key={line.id} className="p-4 bg-zinc-50 border border-zinc-100 rounded-xl flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-zinc-900">{line.name}</div>
                    <div className="text-[10px] text-zinc-400 uppercase tracking-wider">{line.facility}</div>
                  </div>
                  <div className="text-right">
                    <div className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded inline-block mb-1 ${
                      line.status === 'Running' ? 'bg-emerald-50 text-emerald-600' :
                      line.status === 'Down' ? 'bg-red-50 text-red-600' : 'bg-yellow-50 text-yellow-600'
                    }`}>
                      {line.status}
                    </div>
                    <div className="text-xs font-bold text-zinc-900">{Math.round((line.output / line.plan) * 100)}% Target</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm h-fit">
          <h2 className="text-xl font-bold text-zinc-900 mb-6">Critical Alerts</h2>
          <div className="space-y-4">
            {MOCK_QUALITY.map((issue) => (
              <div key={issue.id} className="flex gap-4 p-4 bg-zinc-50 border border-zinc-100 rounded-xl">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                  issue.severity === 'Critical' ? 'bg-red-50 text-red-600' : 'bg-orange-50 text-orange-600'
                }`}>
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-zinc-900">{issue.title}</div>
                  <div className="text-xs text-zinc-500 mt-1">{issue.id} • {issue.date}</div>
                </div>
              </div>
            ))}
            <button 
              onClick={() => notify('All alerts cleared', 'success')}
              className="w-full py-3 text-xs font-bold text-zinc-400 uppercase tracking-widest hover:text-zinc-900 transition-colors"
            >
              View All Alerts
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
