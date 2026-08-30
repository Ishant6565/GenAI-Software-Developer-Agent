"use client";

import React from 'react';
import { 
  Crown, 
  Code2, 
  FlaskConical, 
  ShieldCheck, 
  FileText, 
  RotateCcw, 
  Check, 
  Loader2, 
  ArrowRight 
} from 'lucide-react';
import { AgentRole, ProjectStatus } from '@/lib/types';

interface AgentDAGVisualizerProps {
  activeAgent: AgentRole;
  status: ProjectStatus;
}

export const AgentDAGVisualizer: React.FC<AgentDAGVisualizerProps> = ({
  activeAgent,
  status,
}) => {
  const agents = [
    {
      id: "manager",
      name: "Manager",
      role: "Spec & DAG Decomposition",
      icon: Crown,
      color: "amber",
      borderActive: "border-amber-500 shadow-amber-500/30",
      bgActive: "bg-amber-500/15 text-amber-300",
      textClass: "text-amber-400",
    },
    {
      id: "developer",
      name: "Developer",
      role: "Code Generation & Patching",
      icon: Code2,
      color: "cyan",
      borderActive: "border-cyan-500 shadow-cyan-500/30",
      bgActive: "bg-cyan-500/15 text-cyan-300",
      textClass: "text-cyan-400",
    },
    {
      id: "tester",
      name: "Tester",
      role: "Sandbox Harness & Assertion",
      icon: FlaskConical,
      color: "indigo",
      borderActive: "border-indigo-500 shadow-indigo-500/30",
      bgActive: "bg-indigo-500/15 text-indigo-300",
      textClass: "text-indigo-400",
    },
    {
      id: "reviewer",
      name: "Reviewer",
      role: "Static Analysis & Security",
      icon: ShieldCheck,
      color: "purple",
      borderActive: "border-purple-500 shadow-purple-500/30",
      bgActive: "bg-purple-500/15 text-purple-300",
      textClass: "text-purple-400",
    },
    {
      id: "documentation",
      name: "Doc Agent",
      role: "README & OpenAPI Specs",
      icon: FileText,
      color: "blue",
      borderActive: "border-blue-500 shadow-blue-500/30",
      bgActive: "bg-blue-500/15 text-blue-300",
      textClass: "text-blue-400",
    },
  ];

  const getAgentState = (agentId: string) => {
    if (status === "completed") return "completed";
    if (activeAgent === agentId) return "active";

    // Ordering logic
    const order = ["manager", "developer", "tester", "reviewer", "documentation"];
    const currentIndex = order.indexOf(activeAgent);
    const thisIndex = order.indexOf(agentId);

    if (thisIndex < currentIndex) return "completed";
    return "pending";
  };

  return (
    <div className="w-full glass-panel rounded-2xl p-4 border border-white/[0.08] relative overflow-hidden">
      <div className="flex items-center justify-between mb-3.5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
            Multi-Agent State Machine (LangGraph DAG)
          </h3>
        </div>
        
        {status === "self_healing" && (
          <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/30 text-[11px] font-semibold animate-pulse">
            <RotateCcw className="w-3 h-3 animate-spin" />
            <span>Self-Correction Loop Active</span>
          </div>
        )}
      </div>

      {/* Nodes Pipeline */}
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 relative">
        {agents.map((agent, index) => {
          const Icon = agent.icon;
          const state = getAgentState(agent.id);
          const isActive = state === "active" || (agent.id === "developer" && status === "self_healing");
          const isCompleted = state === "completed";

          return (
            <div key={agent.id} className="relative group">
              <div
                className={`p-3 rounded-xl border transition-all duration-300 flex flex-col justify-between h-full ${
                  isActive
                    ? `${agent.borderActive} ${agent.bgActive} shadow-lg ring-1 ring-white/20 scale-[1.02]`
                    : isCompleted
                    ? 'bg-slate-900/60 border-slate-800 text-slate-300'
                    : 'bg-slate-950/40 border-slate-800/40 text-slate-600 opacity-60'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                      isActive ? 'bg-white/10 text-white' : isCompleted ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-800/50 text-slate-600'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>

                  {isActive ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-white" />
                  ) : isCompleted ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400 font-bold" />
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-slate-700" />
                  )}
                </div>

                <div>
                  <h4 className="text-xs font-bold truncate text-slate-100">{agent.name}</h4>
                  <p className="text-[10px] text-slate-400 truncate mt-0.5">{agent.role}</p>
                </div>
              </div>

              {/* Connecting line for desktop */}
              {index < agents.length - 1 && (
                <div className="hidden sm:block absolute top-1/2 -right-2.5 transform -translate-y-1/2 z-10 text-slate-700">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Self-Healing Loopback indicator */}
      {status === "self_healing" && (
        <div className="mt-3 p-2.5 rounded-xl bg-rose-950/30 border border-rose-500/30 flex items-center justify-between text-xs text-rose-300">
          <div className="flex items-center gap-2">
            <RotateCcw className="w-4 h-4 animate-spin text-rose-400" />
            <span>
              <strong>Feedback Router:</strong> Stack trace parsed from Tester Agent ➔ Developer Agent applying patch
            </span>
          </div>
          <span className="text-[10px] bg-rose-500/20 px-2 py-0.5 rounded font-mono">Attempt 1 / 3</span>
        </div>
      )}
    </div>
  );
};
