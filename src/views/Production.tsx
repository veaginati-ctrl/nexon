import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Factory, Activity, AlertCircle, CheckCircle2, Maximize2, RefreshCcw, Settings, X, Zap, BarChart3 } from 'lucide-react';
import { MOCK_PRODUCTION } from '../constants';
import { useNotify } from '../components/NotificationProvider';

export default function Production() {
  const [selectedLine, setSelectedLine] = useState<any>(null);
  const { notify } = useNotify();

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-12">
        <div>
          <h1 className="text-4xl font-bold text-zinc-900 mb-2 tracking-tight">Multi-Site Operations</h1>
          <p className="text-zinc-500">Real-time shop floor visibility and throughput</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => notify('Production data refreshed', 'success')}
            className="p-2 bg-white border border-zinc-200 text-zinc-400 hover:text-zinc-900 rounded-xl transition-all shadow-sm"
          >
            <RefreshCcw className="w-5 h-5" />
          </button>
          <button 
            onClick={() => notify('Capacity planner initialized', 'info')}
            className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl font-bold transition-all shadow-lg shadow-emerald-500/20"
          >
            Capacity Planner
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {MOCK_PRODUCTION.map((line, i) => (
          <motion.div
            key={line.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white border border-zinc-200 rounded-2xl overflow-hidden group shadow-sm"
          >
            <div className="p-6 border-b border-zinc-100 flex items-center justify-between">
              <div>
                <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1">{line.facility}</div>
                <h3 className="text-lg font-bold text-zinc-900">{line.name}</h3>
              </div>
              <div className={`w-3 h-3 rounded-full ${
                line.status === 'Running' ? 'bg-emerald-500 animate-pulse' :
                line.status === 'Down' ? 'bg-red-500' : 'bg-yellow-500'
              }`} />
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-zinc-50 p-4 rounded-xl border border-zinc-100">
                  <div className="text-[10px] font-bold text-zinc-400 uppercase mb-1">WIP</div>
                  <div className="text-xl font-bold text-zinc-900">{line.wip}</div>
                </div>
                <div className="bg-zinc-50 p-4 rounded-xl border border-zinc-100">
                  <div className="text-[10px] font-bold text-zinc-400 uppercase mb-1">Yield</div>
                  <div className="text-xl font-bold text-emerald-600">{line.yield}%</div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-zinc-400 uppercase mb-2">
                  <span>Output vs Plan</span>
                  <span>{Math.round((line.output / line.plan) * 100)}%</span>
                </div>
                <div className="h-2 bg-zinc-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(line.output / line.plan) * 100}%` }}
                    className={`h-full rounded-full ${
                      (line.output / line.plan) > 0.9 ? 'bg-emerald-500' : 'bg-yellow-500'
                    }`}
                  />
                </div>
                <div className="flex justify-between mt-2 text-[10px] text-zinc-400 font-bold">
                  <span>{line.output} units</span>
                  <span>Target: {line.plan}</span>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 bg-zinc-50 border-t border-zinc-100 flex justify-between items-center">
              <button 
                onClick={() => notify('Line settings accessed', 'info')}
                className="text-zinc-400 hover:text-zinc-900 transition-colors"
              >
                <Settings className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setSelectedLine(line)}
                className="flex items-center gap-2 text-xs font-bold text-emerald-600 hover:text-emerald-700 transition-colors"
              >
                <Maximize2 className="w-4 h-4" />
                Line Details
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedLine && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-zinc-200 rounded-3xl w-full max-w-4xl p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between mb-8">
                <div>
                  <h2 className="text-3xl font-bold text-zinc-900 tracking-tight">{selectedLine.name} Deep Dive</h2>
                  <p className="text-zinc-500">{selectedLine.facility} Facility • Station Performance</p>
                </div>
                <button onClick={() => setSelectedLine(null)}><X className="w-6 h-6 text-zinc-400 hover:text-zinc-600 transition-colors" /></button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {[
                  { label: 'OEE', value: '88.4%', icon: Activity, color: 'text-emerald-600' },
                  { label: 'Availability', value: '94.2%', icon: Zap, color: 'text-blue-600' },
                  { label: 'Quality Rate', value: '99.1%', icon: CheckCircle2, color: 'text-purple-600' },
                ].map((stat, i) => (
                  <div key={i} className="bg-zinc-50 p-6 rounded-2xl border border-zinc-100">
                    <stat.icon className={`w-5 h-5 ${stat.color} mb-4`} />
                    <div className="text-2xl font-bold text-zinc-900">{stat.value}</div>
                    <div className="text-xs font-bold text-zinc-400 uppercase tracking-widest mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-sm">
                <div className="p-4 border-b border-zinc-100 bg-zinc-50 flex items-center justify-between">
                  <h3 className="text-sm font-bold text-zinc-900">Station Load Distribution</h3>
                  <BarChart3 className="w-4 h-4 text-zinc-400" />
                </div>
                <div className="p-6 space-y-4">
                  {['Solder Paste', 'Pick & Place 1', 'Pick & Place 2', 'Reflow Oven', 'AOI Inspection'].map((station, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-xs text-zinc-500 mb-1 font-medium">
                        <span>{station}</span>
                        <span>{Math.floor(Math.random() * 40) + 60}%</span>
                      </div>
                      <div className="h-1.5 bg-zinc-100 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500/50 rounded-full" style={{ width: `${Math.floor(Math.random() * 40) + 60}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
