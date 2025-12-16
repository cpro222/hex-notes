// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.tsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App


import { X } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { useNoteApp } from './ui/hooks/useNoteApp';
import { FileTree } from './ui/components/FileTree';
import { findNode } from './core/domain/FileSystem.ts';

function App() {
  const { files, activeFileId, openFiles, content, toggleFolder, openFile, closeFile, updateContent } = useNoteApp();

  // Helper to get name for tabs
  const getFileName = (id: string) => findNode(files, id)?.name || "Untitled";

  return (
    <div className="flex h-screen w-screen bg-bg text-text font-sans overflow-hidden border border-white/10 m-0 box-border">
      
      {/* Left Panel: File Explorer */}
      <div className="w-64 bg-sidebar border-r border-border flex flex-col">
        <div className="p-4 text-xs font-bold uppercase tracking-widest text-muted border-b border-border">
          file explorer
        </div>
        <div className="flex-1 overflow-y-auto py-2">
          <FileTree nodes={files} activeId={activeFileId} onToggle={toggleFolder} onOpen={openFile} />
        </div>
      </div>

      {/* Right Panel: Editor & Preview */}
      <div className="flex-1 flex flex-col min-w-0 bg-bg">
        
        {/* Tabs Bar */}
        <div className="flex border-b border-border bg-sidebar overflow-x-auto scrollbar-hide h-10">
          {openFiles.map(id => (
            <div 
              key={id} 
              onClick={() => openFile(id)}
              className={`
                group flex items-center gap-2 px-4 text-sm cursor-pointer border-r border-border min-w-[120px] justify-between
                ${activeFileId === id ? 'bg-bg text-white border-t-2 border-t-blue-500' : 'text-muted hover:bg-[#222]'}
              `}
            >
              <span>{getFileName(id)}</span>
              <button onClick={(e) => closeFile(e, id)} className="opacity-0 group-hover:opacity-100 hover:text-white">
                <X size={12} />
              </button>
            </div>
          ))}
        </div>

        {/* Content Area */}
        {activeFileId ? (
          <div className="flex flex-1 overflow-hidden">
            {/* Markdown Input */}
            <textarea
              className="flex-1 bg-bg text-text p-8 resize-none outline-none font-mono text-sm leading-relaxed border-r border-border"
              value={content}
              onChange={(e) => updateContent(e.target.value)}
              spellCheck={false}
              placeholder="Start typing..."
            />
            
            {/* Markdown Preview */}
            <div className="flex-1 bg-bg p-8 overflow-y-auto prose prose-invert prose-p:text-gray-400 prose-headings:text-white prose-headings:font-normal max-w-none">
              <ReactMarkdown>{content}</ReactMarkdown>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center text-muted">
            Select a file to start editing
          </div>
        )}
      </div>
    </div>
  );
}

export default App;