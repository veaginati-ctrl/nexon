import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, AlertTriangle, CheckCircle2, FileText, Plus, Search, Filter, MoreVertical, X, ClipboardCheck, History, Clock } from 'lucide-react';
import { MOCK_QUALITY } from '../constants';
import { useNotify } from '../components/NotificationProvider';

export default function Quality() {
  const [showNCRModal, setShowNCRModal] = useState(false);
  const { notify } = useNotify();

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-12">
        <div>
          <h1 className="text-4xl font-bold text-zinc-900 mb-2 tracking-tight">Quality & Compliance</h1>
          <p className="text-zinc-500">NCR/CAPA workflows and certification management</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => notify('Audit bundle generated', 'success')}
            className="bg-white border border-zinc-200 text-zinc-900 px-4 py-2 rounded-xl font-bold hover:bg-zinc-50 transition-all shadow-sm"
          >
            Audit Bundle
          </button>
          <button 
            onClick={() => setShowNCRModal(true)}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-xl font-bold transition-all shadow-lg shadow-red-500/20"
          >
            <Plus className="w-4 h-4" />
            Log NCR
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <div className="lg:col-span-2 bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="p-6 border-b border-zinc-100 flex items-center justify-between">
            <h2 className="text-xl font-bold text-zinc-900">Active Quality Issues</h2>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500" />
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Live Feed</span>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-zinc-100 bg-zinc-50">
                  <th className="p-4 text-xs font-bold text-zinc-400 uppercase tracking-widest">Issue ID</th>
                  <th className="p-4 text-xs font-bold text-zinc-400 uppercase tracking-widest">Description</th>
                  <th className="p-4 text-xs font-bold text-zinc-400 uppercase tracking-widest">Severity</th>
                  <th className="p-4 text-xs font-bold text-zinc-400 uppercase tracking-widest">Status</th>
                  <th className="p-4 text-xs font-bold text-zinc-400 uppercase tracking-widest">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {MOCK_QUALITY.map((issue) => (
                  <tr key={issue.id} className="hover:bg-zinc-50 transition-colors cursor-pointer group">
                    <td className="p-4">
                      <span className="text-sm font-bold text-zinc-900 group-hover:text-emerald-600 transition-colors">{issue.id}</span>
                      <div className="text-[10px] text-zinc-400 font-bold uppercase">{issue.type}</div>
                    </td>
                    <td className="p-4 text-sm text-zinc-600">{issue.title}</td>
                    <td className="p-4">
                      <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase ${
                        issue.severity === 'Critical' ? 'bg-red-50 text-red-600' :
                        issue.severity === 'Major' ? 'bg-orange-50 text-orange-600' :
                        'bg-blue-50 text-blue-600'
                      }`}>
                        {issue.severity}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <Clock className="w-3 h-3 text-zinc-400" />
                        <span className="text-xs text-zinc-500">{issue.status}</span>
                      </div>
                    </td>
                    <td className="p-4 text-xs text-zinc-400">{issue.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white border border-zinc-200 p-6 rounded-2xl shadow-sm">
            <h3 className="text-lg font-bold text-zinc-900 mb-6 flex items-center gap-2">
              <ClipboardCheck className="w-5 h-5 text-emerald-600" />
              Compliance Status
            </h3>
            <div className="space-y-4">
              {[
                { label: 'ISO 9001:2015', status: 'Active', expiry: '2027-05' },
                { label: 'IATF 16949', status: 'Active', expiry: '2026-11' },
                { label: 'AS9100D', status: 'Pending Renewal', expiry: '2026-03' },
              ].map((cert, i) => (
                <div key={i} className="p-4 bg-zinc-50 border border-zinc-100 rounded-xl">
                  <div className="flex justify-between items-start mb-2">
                    <div className="font-bold text-zinc-900 text-sm">{cert.label}</div>
                    <div className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                      cert.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-yellow-50 text-yellow-600'
                    }`}>{cert.status}</div>
                  </div>
                  <div className="text-xs text-zinc-500">Expires: {cert.expiry}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-zinc-200 p-6 rounded-2xl shadow-sm">
            <h3 className="text-lg font-bold text-zinc-900 mb-4 flex items-center gap-2">
              <History className="w-5 h-5 text-blue-600" />
              Recent Audits
            </h3>
            <div className="space-y-3">
              {[
                { site: 'Shanghai', result: '98/100', date: 'Feb 12' },
                { site: 'Austin', result: '94/100', date: 'Jan 28' },
              ].map((audit, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <span className="text-zinc-500 font-medium">{audit.site} Facility</span>
                  <span className="font-bold text-zinc-900">{audit.result}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showNCRModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-zinc-200 rounded-3xl w-full max-w-lg p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-zinc-900 tracking-tight">Log Non-Conformance</h2>
                <button onClick={() => setShowNCRModal(false)}><X className="w-6 h-6 text-zinc-400 hover:text-zinc-600 transition-colors" /></button>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-zinc-400 uppercase mb-2">Issue Title</label>
                  <input type="text" className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-3 text-zinc-900 focus:ring-2 focus:ring-red-500/20 outline-none" placeholder="Brief description of defect" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-zinc-400 uppercase mb-2">Severity</label>
                    <select className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-3 text-zinc-900 focus:ring-2 focus:ring-red-500/20 outline-none">
                      <option>Minor</option>
                      <option>Major</option>
                      <option>Critical</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-400 uppercase mb-2">Department</label>
                    <select className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-3 text-zinc-900 focus:ring-2 focus:ring-red-500/20 outline-none">
                      <option>Manufacturing</option>
                      <option>Engineering</option>
                      <option>Supply Chain</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-zinc-400 uppercase mb-2">Root Cause Analysis (Preliminary)</label>
                  <textarea className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-3 text-zinc-900 focus:ring-2 focus:ring-red-500/20 outline-none h-24 resize-none" placeholder="Initial findings..." />
                </div>
              </div>

              <div className="mt-10 flex justify-end gap-3">
                <button onClick={() => setShowNCRModal(false)} className="px-6 py-2 text-sm font-bold text-zinc-400 hover:text-zinc-600 transition-colors">Cancel</button>
                <button 
                  onClick={() => {
                    notify('NCR logged and routed to Quality Engineering', 'success');
                    setShowNCRModal(false);
                  }}
                  className="bg-red-600 hover:bg-red-500 text-white px-8 py-2 rounded-xl font-bold transition-all shadow-lg shadow-red-500/20"
                >
                  Submit NCR
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
