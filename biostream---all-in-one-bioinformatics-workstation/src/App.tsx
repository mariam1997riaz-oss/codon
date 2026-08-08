import React, { useState } from 'react';
import { User } from './types';
import { MOCK_USER } from './data/mockBioData';
import { Navbar } from './components/Navbar';
import { DashboardView } from './components/DashboardView';
import { NcbiSuite } from './components/NcbiSuite';
import { EbiSuite } from './components/EbiSuite';
import { GenomeBrowser } from './components/GenomeBrowser';
import { MolecularViewer } from './components/MolecularViewer';
import { SequenceTools } from './components/SequenceTools';
import { WorkflowBuilder } from './components/WorkflowBuilder';
import { CodeSandbox } from './components/CodeSandbox';
import { LiteratureSearch } from './components/LiteratureSearch';
import { BioAiAssistant } from './components/BioAiAssistant';
import { AdminPanel } from './components/AdminPanel';
import { AuthModal } from './components/AuthModal';
import { SubscriptionModal } from './components/SubscriptionModal';
import { ProfileDrawer } from './components/ProfileDrawer';

export function App() {
  const [user, setUser] = useState<User | null>(MOCK_USER);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isAdminView, setIsAdminView] = useState(false);

  // Modals & Drawers state
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isSubscriptionOpen, setIsSubscriptionOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const handleLogin = (newUser: User) => {
    setUser(newUser);
  };

  const handleLogout = () => {
    setUser(null);
    setIsAdminView(false);
    setActiveTab('dashboard');
  };

  const handleDeleteAccount = () => {
    setUser(null);
    setIsAdminView(false);
    setActiveTab('dashboard');
    alert('Your BioStream account and all associated sequence data have been permanently deleted.');
  };

  const handleSelectPlan = (plan: 'free_trial' | 'pro' | 'annual') => {
    if (!user) {
      setIsAuthOpen(true);
      return;
    }
    const maxQueriesMap = { free_trial: 50, pro: 500, annual: 5000 };
    const maxStorageMap = { free_trial: 500, pro: 5000, annual: 50000 };

    setUser({
      ...user,
      plan,
      maxQueries: maxQueriesMap[plan],
      maxStorageMb: maxStorageMap[plan],
    });
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans text-slate-800 selection:bg-teal-500 selection:text-white flex flex-col justify-between">
      {/* Top Main Navigation Bar */}
      <div>
        <Navbar
          activeTab={activeTab}
          setActiveTab={(tab) => {
            setIsAdminView(false);
            setActiveTab(tab);
          }}
          user={user}
          onOpenAuth={() => setIsAuthOpen(true)}
          onOpenProfile={() => setIsProfileOpen(true)}
          onOpenSubscription={() => setIsSubscriptionOpen(true)}
          isAdminView={isAdminView}
          onToggleAdminView={() => setIsAdminView(!isAdminView)}
        />

        {/* Main View Display Area */}
        <main className="pb-16">
          {isAdminView ? (
            <AdminPanel currentUser={user} />
          ) : (
            <>
              {activeTab === 'dashboard' && (
                <DashboardView
                  user={user}
                  onNavigate={setActiveTab}
                  onOpenSubscriptionModal={() => setIsSubscriptionOpen(true)}
                />
              )}
              {activeTab === 'ncbi' && <NcbiSuite />}
              {activeTab === 'ebi' && <EbiSuite />}
              {activeTab === 'genome' && <GenomeBrowser />}
              {activeTab === '3d-pdb' && <MolecularViewer />}
              {activeTab === 'tools' && <SequenceTools />}
              {activeTab === 'workflows' && <WorkflowBuilder />}
              {activeTab === 'code' && <CodeSandbox />}
              {activeTab === 'literature' && <LiteratureSearch />}
              {activeTab === 'bio-ai' && (
                <BioAiAssistant
                  user={user}
                  onUpdateUser={(updated) => setUser(updated)}
                />
              )}
            </>
          )}
        </main>
      </div>

      {/* Footer Status Bar matching Sleek Interface Theme */}
      <footer className="h-9 bg-slate-900 border-t border-slate-800 flex items-center px-6 justify-between text-[10px] font-medium text-slate-400 uppercase tracking-widest z-30">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> NCBI CONNECTED</span>
          <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> EBI ENSEMBL ONLINE</span>
          <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> HPC CLUSTER: IDLE</span>
        </div>
        <div>© 2026 BIOSTREAM SAAS | SYSTEM v4.2.0-LTS</div>
      </footer>

      {/* Modals & Drawers */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLogin={handleLogin}
      />

      <SubscriptionModal
        isOpen={isSubscriptionOpen}
        onClose={() => setIsSubscriptionOpen(false)}
        currentPlan={user?.plan || 'free_trial'}
        onSelectPlan={handleSelectPlan}
      />

      <ProfileDrawer
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        user={user}
        onLogout={handleLogout}
        onDeleteAccount={handleDeleteAccount}
        onOpenSubscriptionModal={() => setIsSubscriptionOpen(true)}
      />
    </div>
  );
}

export default App;
