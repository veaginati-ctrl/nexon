import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, Paperclip, AtSign, Hash, Users, Search, MoreVertical, Smile } from 'lucide-react';
import { useNotify } from '../components/NotificationProvider';

export default function Collaboration() {
  const [message, setMessage] = useState('');
  const { notify } = useNotify();

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    notify(`Message sent to #project-phoenix: ${message}`, 'success');
    setMessage('');
  };

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden">
      {/* Channels Sidebar */}
      <div className="w-72 bg-white border-r border-zinc-200 flex flex-col">
        <div className="p-6 border-b border-zinc-100">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Jump to..."
              className="w-full bg-zinc-50 border border-zinc-200 rounded-lg py-2 pl-10 pr-4 text-xs text-zinc-900 focus:outline-none focus:ring-1 focus:ring-emerald-500/20"
            />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-8">
          <div>
            <div className="flex items-center justify-between text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-4 px-2">
              <span>Channels</span>
              <button className="hover:text-zinc-900 transition-colors">+</button>
            </div>
            <div className="space-y-1">
              {['general', 'project-phoenix', 'quality-alerts', 'supply-chain-ops'].map((channel) => (
                <button
                  key={channel}
                  onClick={() => notify(`Switched to #${channel}`, 'info')}
                  className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all ${
                    channel === 'project-phoenix' ? 'bg-emerald-50 text-emerald-600 font-bold border border-emerald-100' : 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50'
                  }`}
                >
                  <Hash className="w-4 h-4" />
                  {channel}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-4 px-2">
              <span>Direct Messages</span>
              <button className="hover:text-zinc-900 transition-colors">+</button>
            </div>
            <div className="space-y-1">
              {[
                { name: 'Sarah Chen', status: 'online' },
                { name: 'Marcus Thorne', status: 'away' },
                { name: 'Elena Rodriguez', status: 'offline' },
              ].map((user) => (
                <button
                  key={user.name}
                  onClick={() => notify(`Chatting with ${user.name}`, 'info')}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50 transition-all"
                >
                  <div className={`w-2 h-2 rounded-full ${
                    user.status === 'online' ? 'bg-emerald-500' :
                    user.status === 'away' ? 'bg-yellow-500' : 'bg-zinc-300'
                  }`} />
                  {user.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-zinc-50">
        <header className="h-16 border-b border-zinc-200 flex items-center justify-between px-8 bg-white">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center border border-emerald-100">
              <Hash className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-zinc-900 tracking-tight">project-phoenix</h2>
              <p className="text-xs text-zinc-500">NextGen EV Module development thread</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-8 h-8 rounded-full bg-zinc-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-zinc-600">
                  U{i}
                </div>
              ))}
            </div>
            <button className="p-2 text-zinc-400 hover:text-zinc-900 transition-colors"><MoreVertical className="w-5 h-5" /></button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 space-y-8">
          {[
            { user: 'Sarah Chen', time: '10:24 AM', text: 'Has the validation testing for the battery pack started yet?', role: 'Admin' },
            { user: 'Marcus Thorne', time: '10:28 AM', text: 'Yes, we started the thermal stress tests this morning. Results looking good so far.', role: 'Manager' },
            { user: 'Elena Rodriguez', time: '10:30 AM', text: 'I have uploaded the preliminary test plan to the documents folder. Please review.', role: 'User' },
          ].map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-4 group"
            >
              <div className="w-10 h-10 rounded-xl bg-white shrink-0 flex items-center justify-center text-sm font-bold border border-zinc-200 text-zinc-900 shadow-sm">
                {msg.user[0]}
              </div>
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <span className="font-bold text-zinc-900">{msg.user}</span>
                  <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{msg.time}</span>
                </div>
                <div className="text-zinc-600 leading-relaxed">{msg.text}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="p-6 bg-white border-t border-zinc-200">
          <form onSubmit={handleSend} className="bg-zinc-50 border border-zinc-200 rounded-2xl p-2 focus-within:border-emerald-500/30 transition-all shadow-sm">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Message #project-phoenix..."
              className="w-full bg-transparent border-none focus:ring-0 text-zinc-900 p-3 resize-none h-24 text-sm"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend(e);
                }
              }}
            />
            <div className="flex items-center justify-between px-2 pb-2">
              <div className="flex items-center gap-1">
                <button type="button" onClick={() => notify('Attachment dialog opened', 'info')} className="p-2 text-zinc-400 hover:text-zinc-900 hover:bg-white rounded-lg transition-all"><Paperclip className="w-4 h-4" /></button>
                <button type="button" onClick={() => notify('Mention user list opened', 'info')} className="p-2 text-zinc-400 hover:text-zinc-900 hover:bg-white rounded-lg transition-all"><AtSign className="w-4 h-4" /></button>
                <button type="button" onClick={() => notify('Emoji picker opened', 'info')} className="p-2 text-zinc-400 hover:text-zinc-900 hover:bg-white rounded-lg transition-all"><Smile className="w-4 h-4" /></button>
              </div>
              <button
                type="submit"
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-sm transition-all ${
                  message.trim() ? 'bg-emerald-600 text-white hover:bg-emerald-500 shadow-lg shadow-emerald-500/20' : 'bg-zinc-200 text-zinc-400 cursor-not-allowed'
                }`}
              >
                <Send className="w-4 h-4" />
                Send
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
