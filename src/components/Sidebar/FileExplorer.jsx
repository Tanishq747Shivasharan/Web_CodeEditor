import React, { useState } from 'react';
import {
    File,
    FileCode,
    FileJson,
    FilePlus,
    Trash2,
} from 'lucide-react';
import clsx from 'clsx';

const FileIcon = ({ name }) => {
    if (name.endsWith('.jsx') || name.endsWith('.js')) return <FileCode size={16} className="text-yellow-400" color="#f1fa8c" />;
    if (name.endsWith('.ts') || name.endsWith('.tsx')) return <FileCode size={16} color="#007acc" />;
    if (name.endsWith('.css')) return <FileCode size={16} color="#8be9fd" />;
    if (name.endsWith('.json')) return <FileJson size={16} color="#ffb86c" />;
    if (name.endsWith('.py')) return <FileCode size={16} color="#3572A5" />;
    if (name.endsWith('.java')) return <FileCode size={16} color="#b07219" />;
    if (name.endsWith('.cpp')) return <FileCode size={16} color="#f34b7d" />;
    if (name.endsWith('.c')) return <FileCode size={16} color="#555555" />;
    return <File size={16} color="#f8f8f2" />;
};

const FileExplorer = ({ files, onFileSelect, onCreateFile, onDeleteFile, activeFileId }) => {
    const [isCreating, setIsCreating] = useState(false);
    const [newFileName, setNewFileName] = useState('');

    const handleCreateSubmit = (e) => {
        e.preventDefault();
        if (newFileName.trim()) {
            onCreateFile(newFileName);
            setNewFileName('');
            setIsCreating(false);
        }
    };

    return (
        <div style={{ color: 'var(--text-secondary)', height: '100%', display: 'flex', flexDirection: 'column' }}>

            {/* Header with Actions */}
            <div style={{
                padding: '10px',
                fontSize: '11px',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '1px solid var(--border-color)'
            }}>
                <span>Explorer</span>
                <button
                    onClick={() => setIsCreating(true)}
                    title="New File"
                    style={{ padding: '2px', cursor: 'pointer', color: 'var(--text-primary)' }}
                >
                    <FilePlus size={16} />
                </button>
            </div>

            {/* New File Input */}
            {isCreating && (
                <form onSubmit={handleCreateSubmit} style={{ padding: '5px 10px' }}>
                    <input
                        autoFocus
                        type="text"
                        value={newFileName}
                        onChange={(e) => setNewFileName(e.target.value)}
                        placeholder="filename.js"
                        onBlur={() => setIsCreating(false)}
                        style={{
                            width: '100%',
                            background: 'var(--input-bg)',
                            border: '1px solid var(--accent-color)',
                            color: 'var(--text-primary)',
                            fontSize: '13px'
                        }}
                    />
                </form>
            )}

            {/* File List */}
            <div style={{ flex: 1, overflowY: 'auto', paddingTop: '5px' }}>
                {files.map((file) => (
                    <div
                        key={file.id}
                        onClick={() => onFileSelect(file.id)}
                        className={clsx(
                            "flex items-center justify-between px-3 py-1 cursor-pointer select-none text-sm group",
                            activeFileId === file.id ? "bg-white bg-opacity-10 text-white" : "hover:bg-white hover:bg-opacity-5"
                        )}
                        style={{ borderLeft: activeFileId === file.id ? '2px solid var(--accent-color)' : '2px solid transparent' }}
                    >
                        <div className="flex items-center gap-2">
                            <FileIcon name={file.name} />
                            <span>{file.name}</span>
                        </div>

                        <button
                            onClick={(e) => { e.stopPropagation(); onDeleteFile(file.id); }}
                            className="opacity-0 group-hover:opacity-100 transition-opacity"
                            style={{ color: 'var(--error)' }}
                            title="Delete"
                        >
                            <Trash2 size={14} />
                        </button>
                    </div>
                ))}
                {files.length === 0 && (
                    <div style={{ padding: '20px', textAlign: 'center', fontSize: '12px', opacity: 0.5 }}>
                        No files open
                    </div>
                )}
            </div>
        </div>
    );
};

export default FileExplorer;
