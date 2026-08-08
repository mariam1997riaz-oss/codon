import React, { useState } from 'react';
import {
  ShieldCheck,
  Users,
  Activity,
  Database,
  Server,
  TrendingUp,
  Search,
  CheckCircle2,
  XCircle,
  RefreshCw,
  Bell,
  HardDrive,
  Cpu,
} from 'lucide-react';
import { User } from '../types';

interface AdminPanelProps {
  currentUser: User | null;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ currentUser }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'users' | 'system' | 'analytics'>('users');
  const [usersList, setUsersList] = useState([
    { id: 'U-101', name: 'Mariam Riaz', email: 'mariam.riaz@biostream.ai', role: 'admin', plan: 'annual', status: 'Active', joined: '2026-02-10', blastCount: 142 },
    { id: 'U-102', name: 'Prof. Michael Vance', email: 'vance@mit.edu', role: 'user', plan: 'pro', status: 'Active', joined: '2026-03-01', blastCount: 88 },
    { id: 'U-103', name: 'Elena Rostova', email: 'elena@genomics.de', role: 'user', plan: 'free_trial', status: 'Active', joined: '2026-07-28', blastCount: 14 },
    { id: 'U-104', name: 'David K. Chen', email: 'david@biotech-x.com', role: 'user', plan: 'pro', status: 'Active', joined: '2026-05-15', blastCount: 96 },
    { id: 'U-105', name: 'Dr. Alex Rivera', email: 'alex.rivera@genomics.org', role: 'admin', plan: 'annual', status: 'Active', joined: '2026-01-01', blastCount: 310 },
  ]);

  const [announcementText, setAnnouncementText] = useState('System Update: NCBI Entrez e-utilities API v2.4 connector upgraded.');
  const [isSavedBanner, setIsSavedBanner] = useState(false);

  const handleGrantTrial = (userId: string) => {
    setUsersList((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, plan: 'free_trial', status: 'Active' } : u))
    );
  };

  const handleToggleStatus = (userId: string) => {
    setUsersList((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, status: u.status === 'Active' ? 'Suspended' : 'Active' } : u))
    );
  };

  const filteredUsers = usersList.filter(
    (u) =>
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 text-slate-100 animate-fadeIn">
      {/* Top Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-rose-950/80 via-slate-900 to-indigo-950/80 border border-rose-500/30 p-6 shadow-2xl mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-rose-500/20 p-3 text-rose-400 border border-rose-500/30">
            <ShieldCheck className="h-7 w-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-black text-white">BioGenomix Admin Operations Panel</h1>
              <span className="rounded bg-rose-500/20 px-2 py-0.5 text-[10px] font-bold text-rose-300 border border-rose-500/30">
                RESTRICTED ACCESS
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Internal SaaS administration interface for user management, system health telemetry, and subscription revenue monitoring.
            </p>
          </div>
        </div>

        {/* Tab Switchers */}
        <div className="flex items-center gap-2 rounded-xl bg-slate-950 p-1 border border-slate-800">
          <button
            onClick={() => setActiveTab('users')}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
              activeTab === 'users' ? 'bg-rose-600 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            <span>Users</span>
          </button>
          <button
            onClick={() => setActiveTab('system')}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
              activeTab === 'system' ? 'bg-rose-600 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Server className="h-3.5 w-3.5" />
            <span>System Telemetry</span>
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
              activeTab === 'analytics' ? 'bg-rose-600 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            <TrendingUp className="h-3.5 w-3.5" />
            <span>Revenue Metrics</span>
          </button>
        </div>
      </div>

      {/* Main Tab Content */}
      {activeTab === 'users' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-lg font-bold text-white">Registered Users & Lab Accounts</h2>
              <p className="text-xs text-slate-400">View active subscriptions, manage trial periods, and account statuses</p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search user or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-xl bg-slate-950 border border-slate-800 pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-rose-500"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="p-3">User</th>
                  <th className="p-3">Role</th>
                  <th className="p-3">Current Plan</th>
                  <th className="p-3">Joined Date</th>
                  <th className="p-3">BLAST Jobs</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Admin Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filteredUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-850/50">
                    <td className="p-3">
                      <div className="font-bold text-white">{u.name}</div>
                      <div className="text-[11px] text-slate-400">{u.email}</div>
                    </td>
                    <td className="p-3">
                      <span className={`rounded px-2 py-0.5 text-[10px] font-bold ${u.role === 'admin' ? 'bg-rose-500/20 text-rose-300' : 'bg-slate-800 text-slate-300'}`}>
                        {u.role.toUpperCase()}
                      </span>
                    </td>
                    <td className="p-3">
                      <span className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                        u.plan === 'annual'
                          ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                          : u.plan === 'pro'
                          ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                          : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      }`}>
                        {u.plan === 'free_trial' ? '$0 1-Mo Trial' : u.plan === 'pro' ? '$25 4-Months' : '$70 12-Months'}
                      </span>
                    </td>
                    <td className="p-3 font-mono text-slate-400">{u.joined}</td>
                    <td className="p-3 font-bold text-white">{u.blastCount}</td>
                    <td className="p-3">
                      <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        u.status === 'Active' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
                      }`}>
                        {u.status}
                      </span>
                    </td>
                    <td className="p-3 text-right space-x-2">
                      <button
                        onClick={() => handleGrantTrial(u.id)}
                        className="rounded bg-slate-800 px-2.5 py-1 text-[11px] font-semibold text-slate-300 hover:bg-slate-700 hover:text-white"
                      >
                        Grant Trial
                      </button>
                      <button
                        onClick={() => handleToggleStatus(u.id)}
                        className={`rounded px-2.5 py-1 text-[11px] font-semibold ${
                          u.status === 'Active' ? 'bg-rose-950 text-rose-300 hover:bg-rose-900' : 'bg-emerald-950 text-emerald-300 hover:bg-emerald-900'
                        }`}
                      >
                        {u.status === 'Active' ? 'Suspend' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'system' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Service Connections */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
            <h3 className="text-base font-bold text-white flex items-center gap-2 mb-4">
              <Database className="h-5 w-5 text-cyan-400" />
              <span>External API & Database Health</span>
            </h3>

            <div className="space-y-3">
              {[
                { name: 'NCBI Entrez e-utilities API', status: 'Operational', latency: '42 ms' },
                { name: 'NCBI BLAST+ Alignment Engine', status: 'Operational', latency: '120 ms' },
                { name: 'EBI UniProt REST API', status: 'Operational', latency: '65 ms' },
                { name: 'RCSB PDB 3D Structure API', status: 'Operational', latency: '85 ms' },
                { name: 'Gemini 3.6 Flash AI Engine', status: 'Operational', latency: '210 ms' },
              ].map((serv, idx) => (
                <div key={idx} className="flex items-center justify-between rounded-xl bg-slate-950 border border-slate-800 p-3 text-xs">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    <span className="font-semibold text-slate-200">{serv.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-slate-400 text-[11px]">{serv.latency}</span>
                    <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                      {serv.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Broadcast Announcement Config */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl flex flex-col justify-between">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2 mb-2">
                <Bell className="h-5 w-5 text-amber-400" />
                <span>Global System Announcement Banner</span>
              </h3>
              <p className="text-xs text-slate-400 mb-4">Broadcast maintenance alerts or feature release notices to all SaaS users.</p>

              <textarea
                rows={4}
                value={announcementText}
                onChange={(e) => setAnnouncementText(e.target.value)}
                className="w-full rounded-xl bg-slate-950 border border-slate-800 p-3 text-xs text-white focus:outline-none focus:border-rose-500"
              />
            </div>

            <button
              onClick={() => {
                setIsSavedBanner(true);
                setTimeout(() => setIsSavedBanner(false), 2000);
              }}
              className="mt-4 rounded-xl bg-rose-600 py-2.5 text-xs font-bold text-white shadow hover:bg-rose-500 flex items-center justify-center gap-2"
            >
              {isSavedBanner ? <span>Broadcast Updated!</span> : <span>Update Broadcast Banner</span>}
            </button>
          </div>
        </div>
      )}

      {activeTab === 'analytics' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
            <span className="text-xs font-semibold text-slate-400">$0 Free Trial Conversions</span>
            <div className="text-3xl font-black text-emerald-400 mt-2">1,240 Labs</div>
            <p className="text-[11px] text-slate-500 mt-1">1 Month free trial active users</p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
            <span className="text-xs font-semibold text-slate-400">$25 / 4-Month Pro Plans</span>
            <div className="text-3xl font-black text-cyan-400 mt-2">482 Subscriptions</div>
            <p className="text-[11px] text-slate-500 mt-1">$12,050 recurring volume</p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
            <span className="text-xs font-semibold text-slate-400">$70 / 12-Month Annual Plans</span>
            <div className="text-3xl font-black text-purple-400 mt-2">210 Institutions</div>
            <p className="text-[11px] text-slate-500 mt-1">$14,700 enterprise volume</p>
          </div>
        </div>
      )}
    </div>
  );
};
