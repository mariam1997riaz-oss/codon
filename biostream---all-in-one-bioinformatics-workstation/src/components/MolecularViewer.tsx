import React, { useState, useEffect } from 'react';
import {
  Box,
  RotateCw,
  ZoomIn,
  ZoomOut,
  Layers,
  Sparkles,
  Download,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { PdbStructure } from '../types';
import { MOCK_PDB_STRUCTURES } from '../data/mockBioData';

export const MolecularViewer: React.FC = () => {
  const [selectedPdb, setSelectedPdb] = useState<PdbStructure>(MOCK_PDB_STRUCTURES[0]);
  const [renderMode, setRenderMode] = useState<'ribbon' | 'spacefill' | 'wireframe' | 'ball_stick'>('ribbon');
  const [rotation, setRotation] = useState({ x: 15, y: 35, z: 0 });
  const [zoom, setZoom] = useState(1);
  const [autoRotate, setAutoRotate] = useState(true);

  // Auto-rotation timer effect
  useEffect(() => {
    if (!autoRotate) return;
    const interval = setInterval(() => {
      setRotation((prev) => ({ ...prev, y: (prev.y + 2) % 360 }));
    }, 50);
    return () => clearInterval(interval);
  }, [autoRotate]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 text-slate-100 animate-fadeIn space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-white">3D Molecular PDB Structure Renderer</h1>
            <span className="rounded bg-amber-500/20 px-2 py-0.5 text-xs font-bold text-amber-300 border border-amber-500/30">
              RCSB PDB Engine
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Interactive 3D visualization of tertiary protein structures, alpha helices, beta sheets, & ligand complexing.
          </p>
        </div>

        {/* PDB Select Bar */}
        <div className="flex items-center gap-2">
          <select
            value={selectedPdb.pdbId}
            onChange={(e) => {
              const found = MOCK_PDB_STRUCTURES.find((p) => p.pdbId === e.target.value);
              if (found) setSelectedPdb(found);
            }}
            className="rounded-xl bg-slate-900 border border-slate-800 px-3 py-2 text-xs font-bold text-white focus:outline-none focus:border-amber-500"
          >
            {MOCK_PDB_STRUCTURES.map((p) => (
              <option key={p.pdbId} value={p.pdbId}>
                {p.pdbId} - {p.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Control Column */}
        <div className="lg:col-span-4 rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl space-y-5">
          <div>
            <span className="rounded bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold text-amber-300 border border-amber-500/30">
              PDB ID: {selectedPdb.pdbId}
            </span>
            <h2 className="mt-2 text-lg font-bold text-white">{selectedPdb.title}</h2>
            <p className="text-xs text-slate-400 mt-1">{selectedPdb.organism}</p>
          </div>

          <div className="space-y-2 border-t border-slate-800 pt-3 text-xs">
            <div className="flex justify-between text-slate-400">
              <span>Experimental Method:</span>
              <span className="font-bold text-white">{selectedPdb.method}</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Resolution:</span>
              <span className="font-mono font-bold text-cyan-300">{selectedPdb.resolution}</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Chains / Residues:</span>
              <span className="font-bold text-emerald-300">{selectedPdb.chainCount} Chains / {selectedPdb.residueCount} Residues</span>
            </div>
          </div>

          {/* Render Style Mode Buttons */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-2">3D Render Style</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'ribbon', label: 'Secondary Ribbon' },
                { id: 'spacefill', label: 'Spacefill Spheres' },
                { id: 'wireframe', label: 'Wireframe Backbone' },
                { id: 'ball_stick', label: 'Ball & Stick' },
              ].map((mode) => (
                <button
                  key={mode.id}
                  onClick={() => setRenderMode(mode.id as any)}
                  className={`rounded-xl border p-2 text-xs font-bold ${
                    renderMode === mode.id
                      ? 'border-amber-500 bg-amber-950/40 text-amber-300'
                      : 'border-slate-800 bg-slate-950 text-slate-400 hover:bg-slate-850'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          </div>

          {/* Camera Controls */}
          <div className="flex items-center justify-between border-t border-slate-800 pt-4">
            <button
              onClick={() => setAutoRotate(!autoRotate)}
              className={`rounded-xl border px-3 py-1.5 text-xs font-bold flex items-center gap-1.5 ${
                autoRotate ? 'border-amber-500 bg-amber-950/40 text-amber-300' : 'border-slate-800 bg-slate-950 text-slate-400'
              }`}
            >
              <RotateCw className={`h-3.5 w-3.5 ${autoRotate ? 'animate-spin' : ''}`} />
              <span>Auto Rotate</span>
            </button>

            <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => setZoom((z) => Math.min(2.5, z + 0.2))}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
                title="Zoom In"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
              <button
                onClick={() => setZoom((z) => Math.max(0.5, z - 0.2))}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
                title="Zoom Out"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right 3D Interactive Canvas Box */}
        <div className="lg:col-span-8 rounded-2xl border border-slate-800 bg-slate-950 p-6 shadow-2xl relative flex flex-col items-center justify-center min-h-[420px] overflow-hidden">
          {/* Background Ambient Glow */}
          <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/5 via-cyan-500/5 to-purple-500/5 pointer-events-none" />

          {/* Simulated 3D Ribbon / Sphere Molecule Canvas Graphic */}
          <div
            className="relative transition-transform duration-75 ease-out"
            style={{
              transform: `scale(${zoom}) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) rotateZ(${rotation.z}deg)`,
            }}
          >
            {renderMode === 'ribbon' && (
              <svg className="h-64 w-64 drop-shadow-[0_0_25px_rgba(245,158,11,0.3)]" viewBox="0 0 200 200">
                <path
                  d="M 20,100 Q 50,20 100,100 T 180,100"
                  fill="none"
                  stroke="url(#grad1)"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                <path
                  d="M 30,120 Q 80,180 130,110 T 170,80"
                  fill="none"
                  stroke="url(#grad2)"
                  strokeWidth="10"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#10B981" />
                    <stop offset="50%" stopColor="#06B6D4" />
                    <stop offset="100%" stopColor="#F59E0B" />
                  </linearGradient>
                  <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#EC4899" />
                    <stop offset="100%" stopColor="#8B5CF6" />
                  </linearGradient>
                </defs>
              </svg>
            )}

            {renderMode === 'spacefill' && (
              <div className="grid grid-cols-5 gap-2 p-4">
                {[...Array(20)].map((_, i) => (
                  <div
                    key={i}
                    className="h-10 w-10 rounded-full shadow-lg border border-white/20 animate-pulse"
                    style={{
                      backgroundColor: ['#10B981', '#F43F5E', '#06B6D4', '#F59E0B', '#8B5CF6'][i % 5],
                    }}
                  />
                ))}
              </div>
            )}

            {renderMode === 'wireframe' && (
              <svg className="h-64 w-64 text-cyan-400 stroke-current" viewBox="0 0 200 200">
                <polygon points="100,10 40,190 190,60 10,60 160,190" fill="none" strokeWidth="3" />
              </svg>
            )}

            {renderMode === 'ball_stick' && (
              <div className="flex items-center justify-center space-x-3">
                <div className="h-8 w-8 rounded-full bg-emerald-500 shadow-md" />
                <div className="h-1.5 w-12 bg-slate-600" />
                <div className="h-10 w-10 rounded-full bg-cyan-500 shadow-md" />
                <div className="h-1.5 w-12 bg-slate-600" />
                <div className="h-8 w-8 rounded-full bg-amber-500 shadow-md" />
              </div>
            )}
          </div>

          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] text-slate-500 bg-slate-900/80 px-3 py-1.5 rounded-xl border border-slate-800">
            <span>Rotation Y: {rotation.y}° • Zoom: {zoom.toFixed(1)}x</span>
            <a
              href={`https://www.rcsb.org/structure/${selectedPdb.pdbId}`}
              target="_blank"
              rel="noreferrer"
              className="text-cyan-400 hover:underline flex items-center gap-1"
            >
              <span>View in RCSB PDB</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
