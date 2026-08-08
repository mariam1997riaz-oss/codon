import React, { useState } from 'react';
import {
  BrainCircuit,
  Send,
  Sparkles,
  Bot,
  User as UserIcon,
  Cpu,
  RefreshCw,
  Lightbulb,
} from 'lucide-react';
import { User } from '../types';

interface BioAiAssistantProps {
  user: User | null;
  onUpdateUser: (updated: User) => void;
}

export const BioAiAssistant: React.FC<BioAiAssistantProps> = ({ user, onUpdateUser }) => {
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string; time: string }>>([
    {
      sender: 'ai',
      text: "Hello! I am your **BioStream AI Scholar**, powered by server-side Gemini 3.6 Flash.\n\nAsk me about mutation pathogenicity, BLAST alignment optimization, primer design, 3D structure interpretation, or NGS workflow steps.",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const quickPrompts = [
    'Analyze TP53 R273H mutation impact on DNA binding',
    'Explain CRISPR-Cas9 sgRNA SpCas9 PAM site constraints',
    'Design primers for BRCA1 exon 11 amplification',
    'Tune BLAST parameters for short divergent 50bp reads',
  ];

  const handleSendMessage = async (promptText?: string) => {
    const textToSend = promptText || inputQuery;
    if (!textToSend.trim() || isLoading) return;

    if (user && user.queriesUsed >= user.maxQueries) {
      alert('AI Query quota reached for your current plan. Upgrade to $25 (4-mo) or $70 (12-mo) for expanded queries!');
      return;
    }

    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newMsgList = [...messages, { sender: 'user' as const, text: textToSend, time: timeStr }];
    setMessages(newMsgList);
    setInputQuery('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ai/bio-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: textToSend,
          context: 'User is analyzing genomic sequence data in BioStream workstation.',
        }),
      });

      const data = await response.json();
      const aiResponseText = data.text || 'I analyzed your biological query using Gemini 3.6 Flash.';

      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: aiResponseText,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);

      if (user) {
        onUpdateUser({
          ...user,
          queriesUsed: user.queriesUsed + 1,
        });
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: 'Error communicating with Gemini AI assistant backend. Please try again.',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 text-slate-100 animate-fadeIn space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-white">BioAI Scholar Assistant</h1>
            <span className="rounded bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 px-2 py-0.5 text-xs font-bold text-cyan-300 border border-cyan-500/30">
              Gemini 3.6 Flash Engine
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Server-side AI trained on genomic sequences, PubMed literature, PDB structures, & bioinformatics algorithms.
          </p>
        </div>

        {/* Quota Badge */}
        <div className="flex items-center gap-2 rounded-xl bg-slate-900 border border-slate-800 p-2 text-xs">
          <Cpu className="h-4 w-4 text-cyan-400" />
          <span className="text-slate-400">AI Quota:</span>
          <span className="font-bold text-white">{user ? `${user.queriesUsed} / ${user.maxQueries}` : '12 / 50'} Queries</span>
        </div>
      </div>

      {/* Quick Prompt Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {quickPrompts.map((p, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(p)}
            className="rounded-xl border border-slate-800 bg-slate-900/80 p-3 text-left text-xs text-slate-300 hover:border-cyan-500/50 hover:bg-slate-850 hover:text-white transition-all flex items-start gap-2 shadow-sm"
          >
            <Lightbulb className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
            <span className="leading-snug">{p}</span>
          </button>
        ))}
      </div>

      {/* Chat Messages Container */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl flex flex-col justify-between min-h-[460px] max-h-[600px]">
        {/* Messages Feed */}
        <div className="overflow-y-auto space-y-4 pr-2 mb-4">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex gap-3 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.sender === 'ai' && (
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 text-slate-950 font-bold shadow-md">
                  <Bot className="h-4 w-4" />
                </div>
              )}

              <div
                className={`max-w-2xl rounded-2xl p-4 text-xs leading-relaxed shadow-md ${
                  m.sender === 'user'
                    ? 'bg-cyan-600 text-white rounded-br-none'
                    : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-bl-none'
                }`}
              >
                <div className="whitespace-pre-wrap">{m.text}</div>
                <div className={`mt-1.5 text-[10px] ${m.sender === 'user' ? 'text-cyan-100' : 'text-slate-500'}`}>
                  {m.time}
                </div>
              </div>

              {m.sender === 'user' && (
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-800 text-cyan-300 font-bold shadow-md">
                  <UserIcon className="h-4 w-4" />
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-3 items-center text-xs text-cyan-400 font-semibold animate-pulse">
              <Bot className="h-5 w-5 text-emerald-400" />
              <span>BioAI Scholar is computing genomic insights with Gemini 3.6 Flash...</span>
            </div>
          )}
        </div>

        {/* Query Input Form */}
        <div className="flex items-center gap-2 border-t border-slate-800 pt-4">
          <input
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Ask BioAI about mutations, BLAST parameters, sequence algorithms..."
            className="flex-1 rounded-xl bg-slate-950 border border-slate-800 px-4 py-3 text-xs text-white focus:outline-none focus:border-cyan-500"
          />
          <button
            onClick={() => handleSendMessage()}
            disabled={isLoading || !inputQuery.trim()}
            className="rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-5 py-3 text-xs font-bold text-slate-950 shadow hover:opacity-95 disabled:opacity-50 flex items-center gap-1.5"
          >
            <Send className="h-4 w-4" />
            <span>Ask AI</span>
          </button>
        </div>
      </div>
    </div>
  );
};
