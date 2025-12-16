import { useState, useEffect, useMemo } from 'react';
import { NoteService } from '../../core/application/NoteService.ts';
import { InMemoryRepository } from '../../infrastructure/InMemoryRepository.ts';
import { findNode, type FileSystemNode } from '../../core/domain/FileSystem.ts';

export const useNoteApp = () => {
  // Dependency Injection: Inject the Adapter (Repository) into the Service
  const service = useMemo(() => new NoteService(new InMemoryRepository()), []);

  const [files, setFiles] = useState<FileSystemNode[]>([]);
  const [activeFileId, setActiveFileId] = useState<string | null>(null);
  const [openFiles, setOpenFiles] = useState<string[]>([]);
  const [content, setContent] = useState("");

  // Initial Load
  useEffect(() => {
    service.loadFiles().then(data => {
      setFiles(data);
      // Default state matching screenshot
      setOpenFiles(["f-3", "f-1"]); // coffee.md and website.md
      setActiveFileId("f-3"); 
    });
  }, [service]);

  // Sync Content when Active File Changes
  useEffect(() => {
    if (activeFileId) {
      const node = findNode(files, activeFileId);
      if (node && node.content !== undefined) setContent(node.content);
    }
  }, [activeFileId, files]);

  const toggleFolder = (id: string) => {
    const toggleRecursive = (nodes: FileSystemNode[]): FileSystemNode[] => 
      nodes.map(node => {
        if (node.id === id) return { ...node, isOpen: !node.isOpen };
        if (node.children) return { ...node, children: toggleRecursive(node.children) };
        return node;
      });
    setFiles(prev => toggleRecursive(prev));
  };

  const openFile = (id: string) => {
    if (!openFiles.includes(id)) setOpenFiles([...openFiles, id]);
    setActiveFileId(id);
  };

  const closeFile = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const newOpen = openFiles.filter(fid => fid !== id);
    setOpenFiles(newOpen);
    if (activeFileId === id) setActiveFileId(newOpen[newOpen.length - 1] || null);
  };

  const updateContent = (newContent: string) => {
    setContent(newContent);
    if (activeFileId) {
      // Optimistic UI Update
      const updateTree = (nodes: FileSystemNode[]): FileSystemNode[] =>
        nodes.map(node => {
           if (node.id === activeFileId) return { ...node, content: newContent };
           if (node.children) return { ...node, children: updateTree(node.children) };
           return node;
        });
      setFiles(prev => updateTree(prev));
      service.saveNote(activeFileId, newContent);
    }
  };

  return { files, activeFileId, openFiles, content, toggleFolder, openFile, closeFile, updateContent, service };
};