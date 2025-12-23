import React from 'react';
import { Play, Copy, Trash2 } from 'lucide-react';

const TerminalPanel = ({ output, isRunning, onRun }) => {
    return (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-primary)' }}>
            {/* Terminal Header */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '5px 15px',
                borderBottom: '1px solid var(--border-color)',
                backgroundColor: 'var(--bg-secondary)',
                fontSize: '12px',
                textTransform: 'uppercase',
                fontWeight: 'bold',
                color: 'var(--text-secondary)'
            }}>
                <div style={{ display: 'flex', gap: '15px' }}>
                    <span style={{ cursor: 'pointer', color: 'var(--text-primary)', borderBottom: '1px solid var(--accent-color)' }}>Terminal</span>
                    <span style={{ cursor: 'pointer' }}>Output</span>
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                    <button title="Clear" style={{ padding: '2px' }}><Trash2 size={14} /></button>
                    <button
                        onClick={onRun}
                        disabled={isRunning}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '5px',
                            color: isRunning ? 'grey' : 'var(--success)',
                            cursor: isRunning ? 'not-allowed' : 'pointer'
                        }}>
                        <Play size={14} /> Run Code
                    </button>
                </div>
            </div>

            {/* Output Area */}
            <div style={{
                flex: 1,
                padding: '10px',
                fontFamily: 'var(--font-mono)',
                fontSize: '13px',
                overflowY: 'auto',
                color: 'var(--text-primary)',
                whiteSpace: 'pre-wrap'
            }}>
                {output || <span style={{ color: 'var(--text-secondary)' }}>Click "Run Code" to execute...</span>}
            </div>
        </div>
    );
};

export default TerminalPanel;
