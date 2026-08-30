"use client";

import React, { useState } from 'react';
import { 
  Folder, 
  FolderOpen, 
  FileCode, 
  FileJson, 
  FileText, 
  FileSpreadsheet, 
  Copy, 
  Check, 
  Terminal, 
  ExternalLink,
  Code,
  Layers
} from 'lucide-react';
import { FileRecord } from '@/lib/types';

interface CodeEditorViewProps {
  fileTree: Record<string, FileRecord>;
}

export const CodeEditorView: React.FC<CodeEditorViewProps> = ({ fileTree }) => {
  const filePaths = Object.keys(fileTree).sort();
  const [selectedFile, setSelectedFile] = useState<string>(filePaths[0] || "backend/src/server.js");
  const [copied, setCopied] = useState(false);

  // If selected file is not in tree, fallback to first available
  const currentFile = fileTree[selectedFile] || fileTree[filePaths[0]];

  const handleCopy = () => {
    if (!currentFile) return;
    navigator.clipboard.writeText(currentFile.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getFileIcon = (path: string) => {
    if (path.endsWith('.json')) return <FileJson className="w-4 h-4 text-amber-400" />;
    if (path.endsWith('.md')) return <FileText className="w-4 h-4 text-blue-400" />;
    if (path.endsWith('.jsx') || path.endsWith('.tsx')) return <FileCode className="w-4 h-4 text-cyan-400" />;
    if (path.endsWith('.js') || path.endsWith('.ts')) return <FileCode className="w-4 h-4 text-emerald-400" />;
    if (path.endsWith('.py')) return <FileCode className="w-4 h-4 text-indigo-400" />;
    return <FileCode className="w-4 h-4 text-slate-400" />;
  };

  return (
    <div className="w-full glass-panel rounded-2xl border border-white/[0.08] overflow-hidden flex flex-col md:flex-row h-[560px]">
      {/* File Tree Sidebar */}
      <div className="w-full md:w-64 bg-slate-950/60 border-b md:border-b-0 md:border-r border-white/[0.08] flex flex-col">
        <div className="p-3.5 border-b border-white/[0.08] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FolderOpen className="w-4 h-4 text-indigo-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Explorer ({filePaths.length})
            </span>
          </div>
        </div>

        <div className="p-2 space-y-1 overflow-y-auto flex-1 font-mono text-xs">
          {filePaths.length === 0 ? (
            <div className="p-4 text-center text-slate-500 text-xs">
              No files generated yet.
            </div>
          ) : (
            filePaths.map((path) => {
              const isSelected = selectedFile === path;
              const fileName = path.split('/').pop();
              const dir = path.split('/').slice(0, -1).join('/');

              return (
                <button
                  key={path}
                  onClick={() => setSelectedFile(path)}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg flex items-center gap-2 transition-all ${
                    isSelected
                      ? 'bg-indigo-600/20 text-indigo-200 border border-indigo-500/30 font-medium'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60 border border-transparent'
                  }`}
                >
                  {getFileIcon(path)}
                  <span className="truncate flex-1">{path}</span>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Editor Content View */}
      <div className="flex-1 flex flex-col bg-[#080C14] min-w-0">
        {/* Editor Top Bar */}
        <div className="p-3 border-b border-white/[0.08] bg-slate-950/40 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-mono text-xs text-slate-300 truncate">
            <span className="text-indigo-400">~/workspace/</span>
            <span className="font-semibold text-slate-100">{selectedFile}</span>
            {currentFile && (
              <span className="text-[10px] text-slate-500 ml-2">
                ({(currentFile.size_bytes / 1024).toFixed(1)} KB)
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition-all"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400 text-[11px]">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span className="text-[11px]">Copy Code</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Code Content with Line Numbers */}
        <div className="flex-1 overflow-auto p-4 font-mono text-xs leading-relaxed text-slate-200 select-text">
          {currentFile ? (
            <div className="flex gap-4">
              {/* Line Numbers */}
              <div className="select-none text-slate-600 text-right pr-2 border-r border-slate-800 space-y-0.5">
                {currentFile.content.split('\n').map((_, index) => (
                  <div key={index}>{index + 1}</div>
                ))}
              </div>

              {/* Code Lines */}
              <div className="flex-1 overflow-x-auto whitespace-pre space-y-0.5 text-slate-300">
                {currentFile.content.split('\n').map((line, index) => (
                  <div key={index} className="hover:bg-slate-900/40 px-1 rounded">
                    {line || '\n'}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-slate-500">
              <Code className="w-8 h-8 mb-2 opacity-40 text-indigo-400" />
              <p>Select a file from the explorer to view code.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
