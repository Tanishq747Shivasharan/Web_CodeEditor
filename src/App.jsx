import React, { useEffect } from 'react';
import MainLayout from './components/Layout/MainLayout';
import FileExplorer from './components/Sidebar/FileExplorer';
import CodeEditor from './components/Editor/CodeEditor';
import TerminalPanel from './components/Terminal/TerminalPanel';
import { EditorProvider, useEditor } from './store/editorStore';

const AppContent = () => {
  const {
    activeFile,
    userCode,
    updateFileContent,
    handleFileSelect,
    files,
    createFile,
    deleteFile,
    output,
    runCode,
    isRunning
  } = useEditor();

  // Sync editor content with store when active file changes
  // Note: CodeEditor is controlled component via 'value' prop

  return (
    <MainLayout
      leftPanel={
        <FileExplorer
          files={files}
          onFileSelect={handleFileSelect}
          onCreateFile={createFile}
          onDeleteFile={deleteFile}
          activeFileId={activeFile?.id}
        />
      }
      bottomPanel={<TerminalPanel output={output} onRun={runCode} isRunning={isRunning} />}
    >
      <CodeEditor
        content={userCode}
        language={activeFile ? activeFile.language : 'text'}
        onChange={updateFileContent}
      />
    </MainLayout>
  );
};

function App() {
  return (
    <EditorProvider>
      <AppContent />
    </EditorProvider>
  );
}

export default App;
