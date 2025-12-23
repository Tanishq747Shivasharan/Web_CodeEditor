import React, { useState, useRef, useEffect } from 'react';
import { Sidebar, Terminal, Settings } from 'lucide-react';

const MainLayout = ({ children, leftPanel, bottomPanel }) => {
  const [sidebarWidth, setSidebarWidth] = useState(250);
  const [terminalHeight, setTerminalHeight] = useState(200);
  const [isDraggingSidebar, setIsDraggingSidebar] = useState(false);
  const [isDraggingTerminal, setIsDraggingTerminal] = useState(false);

  const containerRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (isDraggingSidebar) {
        const newWidth = e.clientX - 50; // 50px is activity bar width
        if (newWidth > 150 && newWidth < 500) {
          setSidebarWidth(newWidth);
        }
      }
      if (isDraggingTerminal) {
        const newHeight = window.innerHeight - e.clientY - 22; // 22px footer
        if (newHeight > 50 && newHeight < window.innerHeight - 100) {
          setTerminalHeight(newHeight);
        }
      }
    };

    const handleMouseUp = () => {
      setIsDraggingSidebar(false);
      setIsDraggingTerminal(false);
    };

    if (isDraggingSidebar || isDraggingTerminal) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDraggingSidebar, isDraggingTerminal]);

  return (
    <div
      ref={containerRef}
      style={{
        display: 'grid',
        gridTemplateColumns: `50px ${sidebarWidth}px 1fr`,
        gridTemplateRows: 'calc(100vh - 22px) 22px',
        height: '100vh',
        width: '100vw',
        backgroundColor: 'var(--bg-primary)',
        color: 'var(--text-primary)',
        cursor: isDraggingSidebar ? 'col-resize' : (isDraggingTerminal ? 'row-resize' : 'default')
      }}
    >
      {/* Activity Bar */}
      <aside style={{
        gridColumn: '1 / 2',
        gridRow: '1 / 2',
        backgroundColor: 'var(--bg-tertiary)',
        borderRight: '1px solid var(--border-color)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: '10px',
        zIndex: 10
      }}>
        <div style={{ padding: '10px', cursor: 'pointer', color: 'var(--text-primary)' }}>
          <Sidebar size={24} />
        </div>
        <div style={{ marginTop: 'auto', padding: '10px', cursor: 'pointer', color: 'var(--text-secondary)' }}>
          <Settings size={24} />
        </div>
      </aside>

      {/* Sidebar (File Explorer) */}
      <aside style={{
        gridColumn: '2 / 3',
        gridRow: '1 / 2',
        backgroundColor: 'var(--bg-secondary)',
        overflow: 'hidden',
        position: 'relative'
      }}>
        {leftPanel}

        {/* Resize Handle for Sidebar */}
        <div
          onMouseDown={() => setIsDraggingSidebar(true)}
          style={{
            position: 'absolute',
            right: 0,
            top: 0,
            bottom: 0,
            width: '4px',
            cursor: 'col-resize',
            backgroundColor: isDraggingSidebar ? 'var(--accent-color)' : 'transparent',
            zIndex: 10
          }}
          className="hover:bg-blue-500 hover:opacity-50"
        />
      </aside>

      {/* Main Content Area */}
      <main style={{
        gridColumn: '3 / 4',
        gridRow: '1 / 2',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        position: 'relative'
      }}>
        <div style={{ flex: 1, overflow: 'hidden' }}>
          {children}
        </div>

        {/* Resize Handle for Terminal */}
        <div
          onMouseDown={() => setIsDraggingTerminal(true)}
          style={{
            height: '4px',
            cursor: 'row-resize',
            backgroundColor: isDraggingTerminal ? 'var(--accent-color)' : 'var(--border-color)',
            zIndex: 10
          }}
          className="hover:bg-blue-500 hover:opacity-50"
        />

        <div style={{
          height: `${terminalHeight}px`,
          backgroundColor: 'var(--bg-primary)'
        }}>
          {bottomPanel}
        </div>
      </main>

      {/* Status Bar */}
      <footer style={{
        gridColumn: '1 / -1',
        gridRow: '2 / 3',
        backgroundColor: 'var(--accent-color)',
        color: '#fff',
        display: 'flex',
        alignItems: 'center',
        padding: '0 10px',
        fontSize: '12px',
        zIndex: 20
      }}>
        <span>Ready</span>
      </footer>
    </div>
  );
};

export default MainLayout;
