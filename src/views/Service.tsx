import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Headphones, Package, Search, Filter, Plus, Clock, CheckCircle2, AlertCircle, ArrowRight, Wrench } from 'lucide-react';
import { useNotify } from '../components/NotificationProvider';

export default function Service() {
  const [search, setSearch] = useState('');
  const { notify } = useNotify();

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-12">
        <div>
          <h1 className="text-4xl font-bold text-zinc-900 mb-2 tracking-tight">After-Sales & Service</h1>
          <p className="text-zinc-500">RMA intake, repair visibility, and warranty management</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => notify('RMA intake wizard opened', 'info')}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl font-bold transition-all shadow-lg shadow-emerald-500/20"
          >
            <Plus className="w-4 h-4" />
            New RMA Case
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        {[
          { label: 'Open RMAs', value: '24', icon: Package, color: 'text-blue-600' },
          { label: 'In Triage', value: '8', icon: Clock, color: 'text-orange-600' },
          { label: 'In Repair', value: '12', icon: Wrench, color: 'text-purple-600' },
          { label: 'Completed (MTD)', value: '142', icon: CheckCircle2, color: 'text-emerald-600' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white border border-zinc-200 p-6 rounded-2xl shadow-sm"
          >
            <stat.icon className={`w-6 h-6 ${stat.color} mb-4`} />
            <div className="text-3xl font-bold text-zinc-900 mb-1 tracking-tight">{stat.value}</div>
            <div className="text-sm text-zinc-500 font-medium">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="p-6 border-b border-zinc-100 flex items-center justify-between bg-zinc-50">
          <h2 className="text-xl font-bold text-zinc-900">Active Service Pipeline</h2>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
              <input
                type="text"
                placeholder="Search by RMA or Customer..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-white border border-zinc-200 rounded-lg py-1.5 pl-9 pr-4 text-xs text-zinc-900 focus:outline-none focus:ring-1 focus:ring-emerald-500/20"
              />
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-zinc-100 bg-zinc-50">
                <th className="p-4 text-xs font-bold text-zinc-400 uppercase tracking-widest">Case ID</th>
                <th className="p-4 text-xs font-bold text-zinc-400 uppercase tracking-widest">Customer</th>
                <th className="p-4 text-xs font-bold text-zinc-400 uppercase tracking-widest">Product</th>
                <th className="p-4 text-xs font-bold text-zinc-400 uppercase tracking-widest">Status</th>
                <th className="p-4 text-xs font-bold text-zinc-400 uppercase tracking-widest">SLA Status</th>
                <th className="p-4 text-xs font-bold text-zinc-400 uppercase tracking-widest">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {[
                { id: 'RMA-8821', customer: 'SpaceX', product: 'Satellite Array B2', status: 'In Repair', sla: 'On Track', date: '2026-02-20' },
                { id: 'RMA-8822', customer: 'Tesla', product: 'EV Module Gen 3', status: 'Triage', sla: 'At Risk', date: '2026-02-24' },
                { id: 'RMA-8823', customer: 'GE Health', product: 'Imaging Core', status: 'Outbound', sla: 'Completed', date: '2026-02-15' },
              ].map((item) => (
                <tr key={item.id} className="hover:bg-zinc-50 transition-colors group">
                  <td className="p-4">
                    <span className="text-sm font-bold text-zinc-900 group-hover:text-emerald-600 transition-colors">{item.id}</span>
                    <div className="text-[10px] text-zinc-400 font-bold uppercase">{item.date}</div>
                  </td>
                  <td className="p-4 text-sm text-zinc-600 font-medium">{item.customer}</td>
                  <td className="p-4 text-sm text-zinc-500">{item.product}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${
                        item.status === 'In Repair' ? 'bg-purple-500' :
                        item.status === 'Triage' ? 'bg-orange-500' : 'bg-emerald-500'
                      }`} />
                      <span className="text-xs text-zinc-600 font-medium">{item.status}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                      item.sla === 'On Track' ? 'bg-emerald-50 text-emerald-600' :
                      item.sla === 'At Risk' ? 'bg-red-50 text-red-600' : 'bg-zinc-100 text-zinc-500'
                    }`}>
                      {item.sla}
                    </span>
                  </td>
                  <td className="p-4">
                    <button 
                      onClick={() => notify(`Case ${item.id} details retrieved`, 'info')}
                      className="p-2 bg-white border border-zinc-200 hover:bg-zinc-50 rounded-lg text-zinc-400 hover:text-zinc-900 transition-all shadow-sm"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
