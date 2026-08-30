"use client";

import React, { useState, useEffect } from 'react';
import { 
  Bot, 
  Terminal, 
  Download, 
  Github, 
  Sparkles, 
  Clock, 
  Coins, 
  Layers, 
  CheckCircle2, 
  RefreshCw, 
  AlertCircle 
} from 'lucide-react';
import { ProjectStatus } from '@/lib/types';

interface HeaderProps {
  projectName: string;
  status: ProjectStatus;
  tokens: number;
  cost: number;
  totalFiles: number;
  onExportZip: () => void;
  onOpenGitHubModal: () => void;
  isBuilding: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  projectName,
  status,
  tokens,
  cost,
  totalFiles,
  onExportZip,
  onOpenGitHubModal,
  isBuilding,
}) => {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    let interval: any = null;
    if (isBuilding) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else if (status === "idle") {
      setSeconds(0);
    }
    return () => clearInterval(interval);
  }, [isBuilding, status]);

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}s`;
  };

  const getStatusBadge = () => {
    switch (status) {
      case 'planning':
        return (
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 animate-pulse">
            👑 Manager Planning
          </span>
        );
      case 'developing':
        return (
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 animate-pulse">
            💻 Developing Code
          </span>
        );
      case 'testing':
        return (
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 animate-pulse">
            🧪 Sandbox Testing
          </span>
        );
      case 'self_healing':
        return (
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/15 text-rose-400 border border-rose-500/30 animate-pulse">
            <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Self-Healing Fix
          </span>
        );
      case 'reviewing':
        return (
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/10 text-purple-400 border border-purple-500/20 animate-pulse">
            🛡️ Security Audit
          </span>
        );
      case 'documenting':
        return (
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20 animate-pulse">
            📝 Documentation
          </span>
        );
      case 'completed':
        return (
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <CheckCircle2 className="w-3.5 h-3.5" /> Project Ready
          </span>
        );
      default:
        return (
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-400 border border-slate-700">
            Idle Ready
          </span>
        );
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-white/[0.08] px-4 md:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
      {/* Brand & Logo */}
      <div className="flex items-center gap-3.5">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-indigo-600 to-cyan-500 p-0.5 shadow-lg shadow-indigo-500/20 flex items-center justify-center">
          <div className="w-full h-full bg-[#0B0F19] rounded-[10px] flex items-center justify-center text-indigo-400">
            <Bot className="w-5 h-5" />
          </div>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="font-extrabold tracking-tight text-base bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-indigo-300">
              DevAgent AI
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-400 border border-indigo-500/30 uppercase tracking-wider">
              SWE Engine
            </span>
          </div>
          <p className="text-xs text-slate-400 truncate max-w-[200px] md:max-w-xs">
            {projectName || "Autonomous Multi-Agent Workspace"}
          </p>
        </div>
      </div>

      {/* Telemetry Stats */}
      <div className="hidden lg:flex items-center gap-6 text-xs text-slate-300">
        <div className="flex items-center gap-2 bg-slate-900/60 px-3 py-1.5 rounded-lg border border-slate-800">
          <Clock className="w-4 h-4 text-indigo-400" />
          <span className="text-slate-400">Elapsed:</span>
          <span className="font-mono font-semibold text-slate-200">{formatTimer(seconds)}</span>
        </div>

        <div className="flex items-center gap-2 bg-slate-900/60 px-3 py-1.5 rounded-lg border border-slate-800">
          <Coins className="w-4 h-4 text-amber-400" />
          <span className="text-slate-400">Tokens:</span>
          <span className="font-mono font-semibold text-slate-200">{tokens.toLocaleString()}</span>
          <span className="text-[11px] text-slate-400">(${cost.toFixed(3)})</span>
        </div>

        <div className="flex items-center gap-2 bg-slate-900/60 px-3 py-1.5 rounded-lg border border-slate-800">
          <Layers className="w-4 h-4 text-cyan-400" />
          <span className="text-slate-400">Files:</span>
          <span className="font-mono font-semibold text-slate-200">{totalFiles}</span>
        </div>
      </div>

      {/* Status & Actions */}
      <div className="flex items-center gap-3">
        {getStatusBadge()}

        <button
          onClick={onExportZip}
          disabled={totalFiles === 0}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-900/80 hover:bg-slate-800 text-slate-200 border border-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
        >
          <Download className="w-3.5 h-3.5 text-indigo-400" />
          <span>ZIP</span>
        </button>

        <button
          onClick={onOpenGitHubModal}
          disabled={totalFiles === 0}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
        >
          <Github className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Push Repo</span>
        </button>
      </div>
    </header>
  );
};
