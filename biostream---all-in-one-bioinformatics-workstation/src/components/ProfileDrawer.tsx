import React, { useState } from 'react';
import {
  X,
  User as UserIcon,
  Crown,
  Trash2,
  AlertTriangle,
  HardDrive,
  Cpu,
  Dna,
  LogOut,
  ShieldAlert,
} from 'lucide-react';
import { User } from '../types';

interface ProfileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  onLogout: () => void;
  onDeleteAccount: () => void;
  onOpenSubscriptionModal: () => void;
}

export const ProfileDrawer: React.FC<ProfileDrawerProps> = ({
  isOpen,
  onClose,
  user,
  onLogout,
  onDeleteAccount,
  onOpenSubscriptionModal,
}) => {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  if (!isOpen || !user) return null;

  const storagePct = Math.min(100, Math.round((user.storageUsedMb / user.maxStorageMb) * 100));
  const queryPct = Math.min(100, Math.round((user.queriesUsed / user.maxQueries) * 100));

  const handleDeleteConfirmed = () => {
    onDeleteAccount();
    setShowDeleteConfirm(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-md h-full bg-white border-l border-slate-200 p-6 shadow-2xl text-slate-800 flex flex-col justify-between overflow-y-auto">
        {/* Top Header */}
        <div>
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <UserIcon className="h-5 w-5 text-teal-600" />
              <span>User Account & Subscription</span>
            </h2>
            <button
              onClick={onClose}
              className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-800 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* User Details Box */}
          <div className="mt-6 flex items-center gap-4 rounded-2xl bg-slate-50 border border-slate-200 p-4">
            <img
              src={user.avatarUrl}
              alt={user.name}
              className="h-14 w-14 rounded-2xl border-2 border-teal-500/40 object-cover shadow-xs"
            />
            <div>
              <h3 className="text-base font-extrabold text-slate-900">{user.name}</h3>
              <p className="text-xs text-slate-500">{user.email}</p>
              <div className="mt-1.5 flex items-center gap-2">
                <span className="rounded bg-teal-50 px-2 py-0.5 text-[10px] font-bold text-teal-700 border border-teal-200 uppercase">
                  Role: Researcher
                </span>
                <span className="rounded bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-200 uppercase">
                  {user.plan.replace('_', ' ')}
                </span>
              </div>
            </div>
          </div>

          {/* Subscription Usage Card */}
          <div className="mt-6 space-y-4 rounded-2xl bg-slate-50 border border-slate-200 p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                <Crown className="h-4 w-4 text-amber-500" />
                <span>Plan Quota & Storage</span>
              </span>
              <button
                onClick={() => {
                  onClose();
                  onOpenSubscriptionModal();
                }}
                className="text-[11px] font-bold text-teal-600 hover:underline"
              >
                Change Plan
              </button>
            </div>

            {/* AI Queries Meter */}
            <div>
              <div className="flex justify-between text-xs text-slate-500 mb-1">
                <span className="flex items-center gap-1">
                  <Cpu className="h-3.5 w-3.5 text-teal-600" /> AI Scholar Queries
                </span>
                <span className="font-mono font-bold text-slate-800">
                  {user.queriesUsed} / {user.maxQueries}
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                <div
                  className="h-full bg-teal-500 transition-all"
                  style={{ width: `${queryPct}%` }}
                />
              </div>
            </div>

            {/* Storage Meter */}
            <div>
              <div className="flex justify-between text-xs text-slate-500 mb-1">
                <span className="flex items-center gap-1">
                  <HardDrive className="h-3.5 w-3.5 text-indigo-600" /> Cloud Sequence Storage
                </span>
                <span className="font-mono font-bold text-slate-800">
                  {user.storageUsedMb} MB / {user.maxStorageMb} MB
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                <div
                  className="h-full bg-indigo-500 transition-all"
                  style={{ width: `${storagePct}%` }}
                />
              </div>
            </div>

            <div className="border-t border-slate-200 pt-3 flex justify-between text-xs text-slate-500">
              <span>BLAST Alignment Jobs Run:</span>
              <span className="font-bold text-slate-900">{user.blastJobsRun}</span>
            </div>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="space-y-3 pt-6 border-t border-slate-200">
          <button
            onClick={() => {
              onLogout();
              onClose();
            }}
            className="w-full flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 py-3 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <LogOut className="h-4 w-4" />
            <span>Log Out</span>
          </button>

          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="w-full flex items-center justify-center gap-2 rounded-2xl border border-rose-200 bg-rose-50 py-3 text-xs font-bold text-rose-700 hover:bg-rose-100 transition-colors"
          >
            <Trash2 className="h-4 w-4" />
            <span>Delete Account</span>
          </button>
        </div>

        {/* Delete Account Modal Confirmation */}
        {showDeleteConfirm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-4 backdrop-blur-md">
            <div className="w-full max-w-sm rounded-3xl border border-rose-200 bg-white p-6 text-slate-800 shadow-2xl">
              <div className="flex items-center gap-3 text-rose-600">
                <ShieldAlert className="h-6 w-6" />
                <h3 className="text-base font-extrabold text-slate-900">Delete Account?</h3>
              </div>
              <p className="mt-3 text-xs text-slate-600 leading-relaxed">
                Warning: This action is permanent and cannot be undone. All saved sequence datasets, active BLAST job histories, custom pipeline workflows, and subscription settings will be permanently removed.
              </p>
              <div className="mt-6 flex items-center justify-end gap-3">
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDeleteConfirmed}
                  className="rounded-2xl bg-rose-600 px-4 py-2 text-xs font-bold text-white shadow-md hover:bg-rose-500"
                >
                  Permanently Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
