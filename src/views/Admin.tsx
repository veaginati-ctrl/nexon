import React from 'react';
import { motion } from 'motion/react';
import { Shield, Users, Settings, Database, Activity } from 'lucide-react';

export default function Admin() {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <header className="mb-12">
        <h1 className="text-4xl font-bold text-zinc-900 mb-2 tracking-tight">Admin Control Center</h1>
        <p className="text-zinc-500">System-wide configuration and user management</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {[
          { label: 'Total Users', value: '1,284', icon: Users, color: 'text-blue-600' },
          { label: 'Active Sessions', value: '42', icon: Activity, color: 'text-emerald-600' },
          { label: 'System Health', value: '99.9%', icon: Shield, color: 'text-purple-600' },
          { label: 'Database Load', value: '12%', icon: Database, color: 'text-orange-600' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white border border-zinc-200 p-6 rounded-2xl shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Live</span>
            </div>
            <div className="text-3xl font-bold text-zinc-900 mb-1 tracking-tight">{stat.value}</div>
            <div className="text-sm text-zinc-500 font-medium">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="p-6 border-b border-zinc-100 flex items-center justify-between bg-zinc-50">
            <h2 className="text-xl font-bold text-zinc-900">User Management</h2>
            <button className="text-sm font-bold text-emerald-600 hover:text-emerald-500 transition-colors">Add User</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-zinc-100 bg-zinc-50/50">
                  <th className="p-4 text-xs font-bold text-zinc-400 uppercase tracking-widest">User</th>
                  <th className="p-4 text-xs font-bold text-zinc-400 uppercase tracking-widest">Role</th>
                  <th className="p-4 text-xs font-bold text-zinc-400 uppercase tracking-widest">Status</th>
                  <th className="p-4 text-xs font-bold text-zinc-400 uppercase tracking-widest">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {[
                  { name: 'Sarah Chen', email: 's.chen@corp.com', role: 'Admin', status: 'Active' },
                  { name: 'Marcus Thorne', email: 'm.thorne@corp.com', role: 'Manager', status: 'Active' },
                  { name: 'Elena Rodriguez', email: 'e.rod@corp.com', role: 'User', status: 'Inactive' },
                ].map((user, i) => (
                  <tr key={i} className="hover:bg-zinc-50 transition-colors">
                    <td className="p-4">
                      <div className="font-bold text-zinc-900">{user.name}</div>
                      <div className="text-xs text-zinc-500">{user.email}</div>
                    </td>
                    <td className="p-4">
                      <span className="text-[10px] font-bold px-2 py-1 bg-zinc-100 text-zinc-600 rounded uppercase border border-zinc-200">{user.role}</span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${user.status === 'Active' ? 'bg-emerald-500' : 'bg-zinc-300'}`} />
                        <span className="text-sm text-zinc-600 font-medium">{user.status}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <button className="text-zinc-400 hover:text-zinc-900 transition-colors">
                        <Settings className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white border border-zinc-200 p-6 rounded-2xl shadow-sm">
            <h3 className="text-lg font-bold text-zinc-900 mb-4 tracking-tight">System Settings</h3>
            <div className="space-y-4">
              {[
                { label: 'Maintenance Mode', enabled: false },
                { label: 'Public Registration', enabled: false },
                { label: 'API Access', enabled: true },
                { label: 'Audit Logging', enabled: true },
              ].map((setting, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-sm text-zinc-500 font-medium">{setting.label}</span>
                  <div className={`w-10 h-5 rounded-full relative transition-colors cursor-pointer ${setting.enabled ? 'bg-emerald-600' : 'bg-zinc-200'}`}>
                    <div className={`absolute top-1 w-3 h-3 rounded-full bg-white transition-all shadow-sm ${setting.enabled ? 'right-1' : 'left-1'}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
