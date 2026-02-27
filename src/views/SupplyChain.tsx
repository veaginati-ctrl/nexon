import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Truck, Package, Search, Filter, AlertTriangle, TrendingDown, Map, Plus, ShoppingCart } from 'lucide-react';
import { MOCK_INVENTORY } from '../constants';
import { useNotify } from '../components/NotificationProvider';

export default function SupplyChain() {
  const [search, setSearch] = useState('');
  const { notify } = useNotify();

  const filteredInventory = MOCK_INVENTORY.filter(item => 
    item.partNumber.toLowerCase().includes(search.toLowerCase()) ||
    item.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-12">
        <div>
          <h1 className="text-4xl font-bold text-zinc-900 mb-2 tracking-tight">Supply Chain & Materials</h1>
          <p className="text-zinc-500">Global inventory, logistics, and procurement tracking</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => notify('Forecast upload initialized', 'info')}
            className="bg-white border border-zinc-200 text-zinc-900 px-4 py-2 rounded-xl font-bold hover:bg-zinc-50 transition-all shadow-sm"
          >
            Forecast Upload
          </button>
          <button 
            onClick={() => notify('New Purchase Order created', 'success')}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl font-bold transition-all shadow-lg shadow-emerald-500/20"
          >
            <Plus className="w-4 h-4" />
            New PO
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {[
          { label: 'Global Stock Value', value: '$12.4M', icon: Package, color: 'text-blue-600' },
          { label: 'Critical Shortages', value: '3', icon: AlertTriangle, color: 'text-red-600' },
          { label: 'In-Transit Shipments', value: '18', icon: Truck, color: 'text-emerald-600' },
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
              <TrendingDown className="w-4 h-4 text-zinc-300" />
            </div>
            <div className="text-3xl font-bold text-zinc-900 mb-1 tracking-tight">{stat.value}</div>
            <div className="text-sm text-zinc-500 font-medium">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="p-6 border-b border-zinc-100 flex items-center justify-between bg-zinc-50">
            <h2 className="text-xl font-bold text-zinc-900">Inventory Monitor</h2>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                <input
                  type="text"
                  placeholder="Search parts..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="bg-white border border-zinc-200 rounded-lg py-1.5 pl-9 pr-4 text-xs text-zinc-900 focus:outline-none focus:ring-1 focus:ring-emerald-500/20"
                />
              </div>
              <button className="p-1.5 bg-white border border-zinc-200 rounded-lg text-zinc-400 hover:text-zinc-900 transition-colors">
                <Filter className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-zinc-100 bg-zinc-50">
                  <th className="p-4 text-xs font-bold text-zinc-400 uppercase tracking-widest">Part Number</th>
                  <th className="p-4 text-xs font-bold text-zinc-400 uppercase tracking-widest">Description</th>
                  <th className="p-4 text-xs font-bold text-zinc-400 uppercase tracking-widest text-right">Stock</th>
                  <th className="p-4 text-xs font-bold text-zinc-400 uppercase tracking-widest">Status</th>
                  <th className="p-4 text-xs font-bold text-zinc-400 uppercase tracking-widest">Location</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {filteredInventory.map((item) => (
                  <tr key={item.id} className="hover:bg-zinc-50 transition-colors">
                    <td className="p-4 font-bold text-zinc-900 text-sm">{item.partNumber}</td>
                    <td className="p-4 text-sm text-zinc-500">{item.description}</td>
                    <td className="p-4 text-sm text-zinc-900 text-right font-mono">{item.stock.toLocaleString()}</td>
                    <td className="p-4">
                      <div className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded inline-block ${
                        item.stock < item.minThreshold ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'
                      }`}>
                        {item.stock < item.minThreshold ? 'Low Stock' : 'Healthy'}
                      </div>
                    </td>
                    <td className="p-4 text-xs text-zinc-400">{item.location}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm">
          <h2 className="text-xl font-bold text-zinc-900 mb-6 flex items-center gap-2">
            <Map className="w-5 h-5 text-emerald-600" />
            Logistics Pipeline
          </h2>
          <div className="space-y-6">
            {[
              { id: 'SHP-992', from: 'Shenzhen', to: 'Shanghai', status: 'Customs Clearance', eta: 'Tomorrow' },
              { id: 'SHP-104', from: 'Austin', to: 'Berlin', status: 'In Transit', eta: 'Mar 02' },
              { id: 'SHP-881', from: 'Tokyo', to: 'Austin', status: 'Departed Port', eta: 'Mar 05' },
            ].map((shipment, i) => (
              <div key={i} className="relative pl-6 before:absolute before:left-0 before:top-2 before:bottom-0 before:w-0.5 before:bg-zinc-100">
                <div className="absolute left-[-3px] top-2 w-2 h-2 rounded-full bg-emerald-500" />
                <div className="text-xs font-bold text-zinc-900 mb-1">{shipment.id}</div>
                <div className="text-[10px] text-zinc-400 uppercase tracking-wider mb-2 font-bold">
                  {shipment.from} → {shipment.to}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-emerald-600 font-bold">{shipment.status}</span>
                  <span className="text-[10px] text-zinc-400 font-bold uppercase">ETA: {shipment.eta}</span>
                </div>
              </div>
            ))}
            <button 
              onClick={() => notify('Global logistics map opened', 'info')}
              className="w-full py-3 bg-zinc-50 border border-zinc-200 rounded-xl text-xs font-bold text-zinc-400 uppercase tracking-widest hover:text-zinc-900 hover:border-zinc-300 transition-all"
            >
              View Global Map
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
