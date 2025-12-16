import React from 'react';
import type { FileSystemNode } from '../../core/domain/FileSystem.ts';
import { ChevronRight, ChevronDown, FileText } from 'lucide-react';
import { clsx } from 'clsx';

interface Props {
  nodes: FileSystemNode[];
  activeId: string | null;
  onToggle: (id: string) => void;
  onOpen: (id: string) => void;
  depth?: number;
}

export const FileTree: React.FC<Props> = ({ nodes, activeId, onToggle, onOpen, depth = 0 }) => {
  return (
    <div className="flex flex-col">
      {nodes.map(node => {
        const isFolder = node.type === 'folder';
        const isActive = node.id === activeId;
        
        return (
          <div key={node.id}>
            <div 
              className={clsx(
                "flex items-center py-1.5 px-2 cursor-pointer select-none text-sm transition-colors",
                isActive ? "bg-accent text-white" : "text-muted hover:text-text hover:bg-sidebar"
              )}
              style={{ paddingLeft: `${depth * 12 + 12}px` }}
              onClick={() => isFolder ? onToggle(node.id) : onOpen(node.id)}
            >
              <span className="mr-2 opacity-80">
                {isFolder ? (
                  node.isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />
                ) : <FileText size={14} />}
              </span>
              <span>{node.name}</span>
            </div>
            {isFolder && node.isOpen && node.children && (
              <FileTree nodes={node.children} activeId={activeId} onToggle={onToggle} onOpen={onOpen} depth={depth + 1} />
            )}
          </div>
        );
      })}
    </div>
  );
};
