import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FileText, Download, Search, Filter, Upload, MoreVertical, FileCode, FileImage } from 'lucide-react';
import { MOCK_DOCUMENTS } from '../constants';
import { useNotify } from '../components/NotificationProvider';

export default function Documents() {
  const [search, setSearch] = useState('');
  const { notify } = useNotify();

  const handleDownload = (doc: any) => {
    // Real simulated download
    const content = `Document ID: ${doc.id}\nName: ${doc.name}\nVersion: ${doc.version}\nCategory: ${doc.category}\nDate: ${doc.date}\nSize: ${doc.size}\n\n--- Enterprise Portal Metadata ---`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${doc.name.split('.')[0]}_metadata.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    notify(`Downloading ${doc.name}...`, 'success');
  };

  const filteredDocs = MOCK_DOCUMENTS.filter(d => 
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-12">
        <div>
          <h1 className="text-4xl font-bold text-zinc-900 mb-2 tracking-tight">Document Repository</h1>
          <p className="text-zinc-500">Engineering artifacts, compliance packs, and certifications</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => notify('Upload interface initialized', 'info')}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl font-bold transition-all shadow-lg shadow-emerald-500/20"
          >
            <Upload className="w-4 h-4" />
            Upload
          </button>
        </div>
      </header>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
          <input
            type="text"
            placeholder="Search documents by name or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white border border-zinc-200 rounded-xl py-3 pl-10 pr-4 text-zinc-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 shadow-sm"
          />
        </div>
        <button className="flex items-center gap-2 bg-white border border-zinc-200 text-zinc-500 px-4 py-2 rounded-xl hover:bg-zinc-50 hover:text-zinc-900 transition-all shadow-sm">
          <Filter className="w-4 h-4" />
          Filter
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDocs.map((doc, i) => (
          <motion.div
            key={doc.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-white border border-zinc-200 rounded-2xl p-6 hover:border-emerald-200 transition-all group shadow-sm"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-zinc-50 rounded-xl flex items-center justify-center border border-zinc-100 group-hover:border-emerald-500/30 transition-all">
                {doc.name.endsWith('.dwg') ? (
                  <FileCode className="w-6 h-6 text-blue-600" />
                ) : doc.name.endsWith('.jpg') ? (
                  <FileImage className="w-6 h-6 text-purple-600" />
                ) : (
                  <FileText className="w-6 h-6 text-emerald-600" />
                )}
              </div>
              <button className="text-zinc-400 hover:text-zinc-900 transition-colors">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>
            
            <h3 className="text-lg font-bold text-zinc-900 mb-1 truncate tracking-tight">{doc.name}</h3>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-[10px] font-bold px-2 py-0.5 bg-zinc-50 text-zinc-500 rounded uppercase tracking-wider border border-zinc-100">
                {doc.category}
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 bg-zinc-50 text-zinc-400 rounded uppercase tracking-wider border border-zinc-100">
                v{doc.version}
              </span>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-zinc-100">
              <div className="text-xs text-zinc-400 font-medium">
                {doc.date} • {doc.size}
              </div>
              <button 
                onClick={() => handleDownload(doc)}
                className="p-2 bg-zinc-50 border border-zinc-100 hover:bg-emerald-600 text-zinc-400 hover:text-white rounded-lg transition-all shadow-sm"
              >
                <Download className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
