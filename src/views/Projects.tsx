import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Search, Filter, MoreVertical, Calendar, User, MapPin, CheckCircle2, Clock, AlertCircle, X, ChevronRight } from 'lucide-react';
import { MOCK_PROJECTS } from '../constants';
import { Project } from '../types';
import { useNotify } from '../components/NotificationProvider';

export default function Projects() {
  const [search, setSearch] = useState('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showNewModal, setShowNewModal] = useState(false);
  const { notify } = useNotify();

  const filteredProjects = MOCK_PROJECTS.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.customer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-12">
        <div>
          <h1 className="text-4xl font-bold text-zinc-900 mb-2 tracking-tight">Portfolio & NPI</h1>
          <p className="text-zinc-500">R&D through Mass Production tracking</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowNewModal(true)}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl font-bold transition-all shadow-lg shadow-emerald-500/20"
          >
            <Plus className="w-4 h-4" />
            New Project
          </button>
        </div>
      </header>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
          <input
            type="text"
            placeholder="Search by project or customer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white border border-zinc-200 rounded-xl py-3 pl-10 pr-4 text-zinc-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          />
        </div>
        <button 
          onClick={() => notify('Filter options opened', 'info')}
          className="flex items-center gap-2 bg-white border border-zinc-200 text-zinc-500 px-4 py-2 rounded-xl hover:bg-zinc-50 transition-all"
        >
          <Filter className="w-4 h-4" />
          Filter
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-white border border-zinc-200 rounded-2xl p-6 hover:border-emerald-200 transition-all group shadow-sm"
          >
            <div className="flex items-start justify-between mb-6">
              <div>
                <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1">{project.customer}</div>
                <h3 className="text-xl font-bold text-zinc-900 group-hover:text-emerald-600 transition-colors">{project.name}</h3>
              </div>
              <div className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                project.health === 'Green' ? 'bg-emerald-50 text-emerald-600' :
                project.health === 'Yellow' ? 'bg-yellow-50 text-yellow-600' :
                'bg-red-50 text-red-600'
              }`}>
                {project.health}
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3 text-sm text-zinc-500">
                <User className="w-4 h-4" />
                {project.owner}
              </div>
              <div className="flex items-center gap-3 text-sm text-zinc-500">
                <MapPin className="w-4 h-4" />
                {project.site}
              </div>
              <div className="flex items-center gap-3 text-sm text-zinc-500">
                <Calendar className="w-4 h-4" />
                {project.status}
              </div>
            </div>

            <div className="pt-6 border-t border-zinc-100 flex items-center justify-between">
              <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full bg-zinc-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-zinc-500">
                    U{i}
                  </div>
                ))}
              </div>
              <button 
                onClick={() => setSelectedProject(project)}
                className="text-sm font-bold text-emerald-600 hover:text-emerald-700 transition-colors"
              >
                View Details
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-zinc-200 rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl"
            >
              <div className="p-8 border-b border-zinc-100 flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">{selectedProject.id}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      selectedProject.health === 'Green' ? 'bg-emerald-50 text-emerald-600' :
                      selectedProject.health === 'Yellow' ? 'bg-yellow-50 text-yellow-600' :
                      'bg-red-50 text-red-600'
                    }`}>{selectedProject.health} Health</span>
                  </div>
                  <h2 className="text-3xl font-bold text-zinc-900 tracking-tight">{selectedProject.name}</h2>
                  <p className="text-zinc-500 mt-1">{selectedProject.customer} • {selectedProject.site}</p>
                </div>
                <button onClick={() => setSelectedProject(null)} className="p-2 hover:bg-zinc-100 rounded-full transition-colors">
                  <X className="w-6 h-6 text-zinc-400" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                  <div className="bg-zinc-50 p-6 rounded-2xl border border-zinc-100">
                    <div className="text-xs font-bold text-zinc-400 uppercase mb-2">Program Owner</div>
                    <div className="text-lg font-bold text-zinc-900">{selectedProject.owner}</div>
                  </div>
                  <div className="bg-zinc-50 p-6 rounded-2xl border border-zinc-100">
                    <div className="text-xs font-bold text-zinc-400 uppercase mb-2">Current Status</div>
                    <div className="text-lg font-bold text-zinc-900">{selectedProject.status}</div>
                  </div>
                  <div className="bg-zinc-50 p-6 rounded-2xl border border-zinc-100">
                    <div className="text-xs font-bold text-zinc-400 uppercase mb-2">Completion</div>
                    <div className="text-lg font-bold text-zinc-900">64%</div>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-zinc-900 mb-6">Milestone Timeline</h3>
                <div className="space-y-6 relative before:absolute before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-zinc-100">
                  {selectedProject.milestones.map((m, i) => (
                    <div key={m.id} className="relative pl-12">
                      <div className={`absolute left-2 top-1.5 w-4 h-4 rounded-full border-4 border-white z-10 shadow-sm ${
                        m.status === 'Completed' ? 'bg-emerald-500' :
                        m.status === 'In Progress' ? 'bg-blue-500' :
                        m.status === 'Delayed' ? 'bg-red-500' : 'bg-zinc-300'
                      }`} />
                      <div className="bg-white border border-zinc-100 p-4 rounded-xl flex items-center justify-between shadow-sm">
                        <div>
                          <div className="font-bold text-zinc-900">{m.name}</div>
                          <div className="text-xs text-zinc-500 mt-1">{m.date}</div>
                        </div>
                        <div className={`text-[10px] font-bold uppercase px-2 py-1 rounded ${
                          m.status === 'Completed' ? 'text-emerald-600 bg-emerald-50' :
                          m.status === 'In Progress' ? 'text-blue-600 bg-blue-50' :
                          m.status === 'Delayed' ? 'text-red-600 bg-red-50' : 'text-zinc-500 bg-zinc-100'
                        }`}>
                          {m.status}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 border-t border-zinc-100 bg-zinc-50 flex justify-end gap-3">
                <button 
                  onClick={() => notify('BOM view not available in demo', 'info')}
                  className="px-4 py-2 text-sm font-bold text-zinc-500 hover:text-zinc-900 transition-colors"
                >
                  View BOM
                </button>
                <button 
                  onClick={() => notify('ECO logs retrieved', 'success')}
                  className="px-4 py-2 text-sm font-bold text-zinc-500 hover:text-zinc-900 transition-colors"
                >
                  Change Logs
                </button>
                <button 
                  onClick={() => notify('Action items updated', 'success')}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2 rounded-xl font-bold transition-all"
                >
                  Update Status
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* New Project Modal */}
      <AnimatePresence>
        {showNewModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="bg-white border border-zinc-200 rounded-3xl w-full max-w-lg p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-zinc-900 tracking-tight">New Program Initialization</h2>
                <button onClick={() => setShowNewModal(false)}><X className="w-6 h-6 text-zinc-400 hover:text-zinc-600 transition-colors" /></button>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-zinc-400 uppercase mb-2">Project Name</label>
                  <input type="text" className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-3 text-zinc-900 focus:ring-2 focus:ring-emerald-500/20 outline-none" placeholder="e.g. Project Phoenix" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-zinc-400 uppercase mb-2">Customer</label>
                  <input type="text" className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-3 text-zinc-900 focus:ring-2 focus:ring-emerald-500/20 outline-none" placeholder="e.g. Blue Origin" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-zinc-400 uppercase mb-2">Primary Site</label>
                    <select className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-3 text-zinc-900 focus:ring-2 focus:ring-emerald-500/20 outline-none">
                      <option>Austin, TX</option>
                      <option>Shanghai, CN</option>
                      <option>Berlin, DE</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-400 uppercase mb-2">Initial Phase</label>
                    <select className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-3 text-zinc-900 focus:ring-2 focus:ring-emerald-500/20 outline-none">
                      <option>R&D / Concept</option>
                      <option>NPI Stage 1</option>
                      <option>Production</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="mt-10 flex justify-end gap-3">
                <button onClick={() => setShowNewModal(false)} className="px-6 py-2 text-sm font-bold text-zinc-400 hover:text-zinc-600 transition-colors">Cancel</button>
                <button 
                  onClick={() => {
                    notify('Project created successfully', 'success');
                    setShowNewModal(false);
                  }}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-2 rounded-xl font-bold transition-all shadow-lg shadow-emerald-500/20"
                >
                  Create Project
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
