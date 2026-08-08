import React, { useState } from 'react';
import { X, Mail, Lock, User as UserIcon, Sparkles, CheckCircle2 } from 'lucide-react';
import { PlanType, User } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: User) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
}) => {
  const [mode, setMode] = useState<'login' | 'signup'>('signup');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [selectedPlan, setSelectedPlan] = useState<PlanType>('free_trial');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleGoogleSignIn = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const googleUser: User = {
        id: `USER-G-${Math.floor(Math.random() * 89999 + 10000)}`,
        name: 'Dr. Alex Rivera',
        email: 'alex.rivera@genomics.org',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        role: 'user',
        plan: selectedPlan,
        planStartDate: new Date().toISOString(),
        planExpiryDate: new Date(Date.now() + 30 * 86400000).toISOString(),
        queriesUsed: 12,
        maxQueries: selectedPlan === 'free_trial' ? 50 : 1000,
        storageUsedMb: 120,
        maxStorageMb: selectedPlan === 'free_trial' ? 500 : 50000,
        blastJobsRun: 8,
        savedSequencesCount: 5,
      };
      onLoginSuccess(googleUser);
      onClose();
    }, 800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      const newUser: User = {
        id: `USER-EM-${Math.floor(Math.random() * 89999 + 10000)}`,
        name: name || email.split('@')[0],
        email,
        avatarUrl: `https://api.dicebear.com/7.x/identicon/svg?seed=${encodeURIComponent(email)}`,
        role: email.toLowerCase().includes('admin') ? 'admin' : 'user',
        plan: selectedPlan,
        planStartDate: new Date().toISOString(),
        planExpiryDate: new Date(Date.now() + 30 * 86400000).toISOString(),
        queriesUsed: 0,
        maxQueries: selectedPlan === 'free_trial' ? 50 : 1000,
        storageUsedMb: 0,
        maxStorageMb: selectedPlan === 'free_trial' ? 500 : 50000,
        blastJobsRun: 0,
        savedSequencesCount: 0,
      };
      onLoginSuccess(newUser);
      onClose();
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl text-slate-800 overflow-hidden">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-800 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Title */}
        <div className="text-center mb-6">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 border border-teal-200 shadow-sm">
            <Sparkles className="h-6 w-6 text-teal-600" />
          </div>
          <h2 className="mt-3 text-xl font-extrabold text-slate-900">
            {mode === 'login' ? 'Sign In to BioStream' : 'Create Your BioStream Account'}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Access NCBI & EBI databases, sequence analysis tools, & AI Scholar
          </p>
        </div>

        {/* Quick Google Sign In */}
        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={loading}
          className="w-full flex items-center justify-center gap-2.5 rounded-2xl border border-slate-200 bg-slate-50 py-3 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-100 disabled:opacity-50"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.28v3.15C3.25 21.3 7.31 24 12 24z"
            />
            <path
              fill="#FBBC05"
              d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.28C.46 8.21 0 10.05 0 12s.46 3.79 1.28 5.42l4-3.15z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.25 2.7 1.28 6.58l4 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
            />
          </svg>
          <span>Continue with Google</span>
        </button>

        <div className="relative my-4 text-center text-xs text-slate-400 font-semibold">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200" />
          </div>
          <span className="relative bg-white px-3">OR EMAIL & PASSWORD</span>
        </div>

        {/* Email Form */}
        <form onSubmit={handleSubmit} className="space-y-3">
          {mode === 'signup' && (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
              <div className="relative">
                <UserIcon className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Dr. Jane Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-2xl bg-slate-50 border border-slate-200 pl-10 pr-3 py-2.5 text-xs text-slate-800 font-medium focus:outline-none focus:border-teal-500"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
              <input
                type="email"
                required
                placeholder="researcher@lab.org"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-2xl bg-slate-50 border border-slate-200 pl-10 pr-3 py-2.5 text-xs text-slate-800 font-medium focus:outline-none focus:border-teal-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-2xl bg-slate-50 border border-slate-200 pl-10 pr-3 py-2.5 text-xs text-slate-800 font-medium focus:outline-none focus:border-teal-500"
              />
            </div>
          </div>

          {mode === 'signup' && (
            <div className="mt-3 rounded-2xl bg-teal-50/60 border border-teal-100 p-3 space-y-1.5">
              <span className="text-[11px] font-bold text-slate-700">Default Plan Selection:</span>
              <div className="flex items-center gap-2 text-xs text-teal-800 font-bold">
                <CheckCircle2 className="h-4 w-4 text-teal-600" />
                <span>$0 for 1 Month Free Trial (Auto-Activated)</span>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 rounded-2xl bg-slate-900 py-3 text-xs font-bold text-white shadow-md hover:bg-slate-800 disabled:opacity-50 uppercase tracking-wide"
          >
            {loading ? 'Authenticating...' : mode === 'login' ? 'Sign In' : 'Create Free Trial Account'}
          </button>
        </form>

        {/* Mode Switch Footer */}
        <div className="mt-4 text-center text-xs text-slate-500 font-medium">
          {mode === 'login' ? (
            <p>
              Don't have an account?{' '}
              <button onClick={() => setMode('signup')} className="text-teal-600 font-bold hover:underline">
                Start 1-Month Free Trial
              </button>
            </p>
          ) : (
            <p>
              Already registered?{' '}
              <button onClick={() => setMode('login')} className="text-teal-600 font-bold hover:underline">
                Sign In
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
