import React from 'react';
import Editor from '@monaco-editor/react';

const CodeEditor = ({ content = "// Select a file to view content", language = "javascript", onChange }) => {

    const handleEditorChange = (value) => {
        if (onChange) onChange(value);
    };

    return (
        <div style={{ width: '100%', height: '100%' }}>
            <Editor
                height="100%"
                defaultLanguage="javascript"
                language={language}
                value={content}
                theme="vs-dark"
                onChange={handleEditorChange}
                options={{
                    minimap: { enabled: true },
                    fontSize: 14,
                    wordWrap: 'on',
                    automaticLayout: true,
                    padding: { top: 16 }
                }}
            />
        </div>
    );
};

export default CodeEditor;
