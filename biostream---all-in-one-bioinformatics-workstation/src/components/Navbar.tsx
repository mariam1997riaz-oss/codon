import React from 'react';
import {
  Dna,
  ShieldCheck,
  User as UserIcon,
  Crown,
  Sparkles,
  Search,
  BookOpen,
  Activity,
  Layers,
  Box,
  Terminal,
  BrainCircuit,
  Sun,
  Moon,
  LogOut,
  Settings,
} from 'lucide-react';
import { User } from '../types';

interface NavbarProps {
  user: User | null;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onOpenAuth: () => void;
  onOpenSubscription: () => void;
  onOpenProfile: () => void;
  onToggleAdminView: () => void;
  isAdminView: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  user,
  activeTab,
  setActiveTab,
  darkMode,
  setDarkMode,
  onOpenAuth,
  onOpenSubscription,
  onOpenProfile,
  onToggleAdminView,
  isAdminView,
}) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Activity },
    { id: 'ncbi', label: 'NCBI Suite', icon: Search },
    { id: 'ebi', label: 'EBI Databases', icon: Layers },
    { id: 'genome', label: 'Genome Browser', icon: Dna },
    { id: 'tools', label: 'Lab Tools', icon: Box },
    { id: '3d-pdb', label: '3D Molecule', icon: Box },
    { id: 'workflows', label: 'Workflows & Code', icon: Terminal },
    { id: 'literature', label: 'PubMed Papers', icon: BookOpen },
    { id: 'bio-ai', label: 'BioAI Scholar', icon: BrainCircuit },
  ];

  const getPlanBadge = () => {
    if (!user) return { label: 'TRIAL ACCESS', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
    switch (user.plan) {
      case 'annual':
        return { label: 'ULTIMATE LAB', color: 'bg-purple-50 text-purple-700 border-purple-200' };
      case 'pro':
        return { label: 'PRO RESEARCHER', color: 'bg-teal-50 text-teal-700 border-teal-200' };
      default:
        return { label: '1-MO FREE TRIAL', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
    }
  };

  const badge = getPlanBadge();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md text-slate-800 shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setActiveTab('dashboard')}
            className="flex items-center gap-3 group text-left focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-teal-500 to-emerald-400 flex items-center justify-center text-white font-extrabold text-xl shadow-md transition-transform group-hover:scale-105">
              <Dna className="h-6 w-6 text-white" />
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600">
                BIOSTREAM
              </span>
              <p className="text-[10px] text-slate-400 font-medium">Genomics & Bioinformatics Suite</p>
            </div>
          </button>
        </div>

        {/* Global Search Bar */}
        <div className="hidden md:flex flex-1 max-w-md px-2">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search NCBI, EBI, Genome Browser, or Literature..."
              onKeyDown={(e) => {
                if (e.key === 'Enter') setActiveTab('ncbi');
              }}
              className="w-full h-10 pl-10 pr-4 bg-slate-100 rounded-full border border-slate-200/60 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 text-xs transition-all placeholder:text-slate-400 shadow-inner"
            />
            <div className="absolute left-3.5 top-2.5 text-slate-400">
              <Search className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Right Action Bar */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Subscription Badge */}
          <button
            onClick={onOpenSubscription}
            className={`hidden sm:flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold tracking-wide uppercase transition-all hover:scale-105 shadow-xs ${badge.color}`}
          >
            <Crown className="h-3.5 w-3.5 text-amber-500" />
            <span>{badge.label}</span>
          </button>



          {/* User Auth / Account Button */}
          {user ? (
            <button
              onClick={onOpenProfile}
              className="flex items-center gap-2 rounded-full bg-slate-100 p-1 pr-3 text-xs font-semibold text-slate-800 border border-slate-200 hover:bg-slate-200 transition-colors"
            >
              <div className="w-7 h-7 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xs border border-indigo-200">
                {user.name.split(' ').map(n=>n[0]).join('')}
              </div>
              <div className="text-left hidden sm:block">
                <p className="text-xs font-bold text-slate-900 leading-none">{user.name}</p>
                <p className="text-[10px] text-teal-600 font-medium tracking-wide uppercase mt-0.5">{user.plan.replace('_', ' ')}</p>
              </div>
            </button>
          ) : (
            <button
              onClick={onOpenAuth}
              className="flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-xs font-bold text-white shadow-md hover:bg-slate-800 transition-colors"
            >
              <UserIcon className="h-3.5 w-3.5" />
              <span>Sign In / Trial</span>
            </button>
          )}
        </div>
      </div>

      {/* Sub Navigation Bar */}
      <div className="border-t border-slate-100 bg-slate-50/80 px-6 py-2">
        <nav className="flex items-center gap-1 overflow-x-auto scrollbar-none max-w-7xl mx-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id && !isAdminView;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  if (isAdminView) onToggleAdminView();
                }}
                className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-white text-teal-700 shadow-sm border border-slate-200'
                    : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-900'
                }`}
              >
                <Icon className={`h-4 w-4 ${isActive ? 'text-teal-600' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
