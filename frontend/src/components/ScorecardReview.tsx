"use client";

import React from 'react';
import { 
  ShieldCheck, 
  Award, 
  CheckCircle2, 
  AlertTriangle, 
  Info, 
  Sparkles, 
  Lock, 
  Activity,
  FileCheck 
} from 'lucide-react';
import { ReviewReport } from '@/lib/types';

interface ScorecardReviewProps {
  review?: ReviewReport;
}

export const ScorecardReview: React.FC<ScorecardReviewProps> = ({ review }) => {
  if (!review) {
    return (
      <div className="w-full glass-panel rounded-2xl p-8 border border-white/[0.08] flex flex-col items-center justify-center text-center h-[560px]">
        <ShieldCheck className="w-12 h-12 text-indigo-400 mb-3 opacity-50" />
        <h3 className="text-base font-bold text-slate-200 mb-1">
          Security & Quality Review Pending
        </h3>
        <p className="text-xs text-slate-400 max-w-md">
          The Reviewer Agent will perform AST static analysis, security vulnerability audits, and score the codebase once testing completes.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full glass-panel rounded-2xl border border-white/[0.08] p-5 overflow-y-auto h-[560px] space-y-6">
      {/* Top Score Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Overall Score */}
        <div className="p-4 rounded-xl bg-gradient-to-br from-indigo-950/40 to-slate-900 border border-indigo-500/30 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center font-extrabold text-2xl text-indigo-300 font-mono">
            {review.score}
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-xs text-indigo-400 font-bold uppercase tracking-wider">
              <Award className="w-4 h-4" /> Code Quality
            </div>
            <span className="text-lg font-bold text-slate-100">Grade {review.grade}</span>
            <p className="text-[10px] text-slate-400">Target Score &ge; 80</p>
          </div>
        </div>

        {/* Security Audit */}
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Lock className="w-7 h-7" />
          </div>
          <div>
            <div className="text-xs text-emerald-400 font-bold uppercase tracking-wider">
              Security Audit
            </div>
            <span className="text-sm font-bold text-slate-200">0 Vulnerabilities</span>
            <p className="text-[10px] text-slate-400">OWASP Top 10 Guardrails</p>
          </div>
        </div>

        {/* Test Coverage */}
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Activity className="w-7 h-7" />
          </div>
          <div>
            <div className="text-xs text-cyan-400 font-bold uppercase tracking-wider">
              Test Coverage
            </div>
            <span className="text-sm font-bold text-slate-200">{review.test_coverage_percent}% Lines</span>
            <p className="text-[10px] text-slate-400">Unit & Integration Tests</p>
          </div>
        </div>
      </div>

      {/* Review Summary */}
      <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-2 flex items-center gap-2">
          <FileCheck className="w-4 h-4 text-indigo-400" />
          Reviewer Audit Summary
        </h4>
        <p className="text-xs text-slate-300 leading-relaxed">{review.summary}</p>
      </div>

      {/* Categorized Findings */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3">
          AST & Static Analysis Insights ({review.findings.length})
        </h4>
        <div className="space-y-2.5">
          {review.findings.map((f, i) => (
            <div
              key={i}
              className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 flex items-start gap-3"
            >
              <div className="mt-0.5">
                {f.severity === "critical" ? (
                  <AlertTriangle className="w-4 h-4 text-rose-400" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    {f.category}
                  </span>
                  {f.file_path && (
                    <span className="text-[10px] font-mono text-slate-400">
                      {f.file_path} {f.line_number && `:L${f.line_number}`}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-200">{f.message}</p>
                {f.suggestion && (
                  <p className="text-[11px] text-slate-400 mt-1">
                    <strong className="text-slate-300">Suggestion:</strong> {f.suggestion}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
