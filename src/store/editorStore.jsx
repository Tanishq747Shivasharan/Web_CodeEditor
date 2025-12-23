import React, { createContext, useContext, useState, useEffect } from 'react';
import { executeCode, LANGUAGE_IDS } from '../api/judge0';

const EditorContext = createContext();

const INITIAL_FILES = [
    {
        id: 'script.js',
        name: 'script.js',
        type: 'file',
        content: '// JavaScript Example\nconsole.log("Hello from JS");',
        language: 'javascript'
    },
    {
        id: 'main.py',
        name: 'main.py',
        type: 'file',
        content: '# Python Example\nprint("Hello from Python")',
        language: 'python'
    }
];

export const EditorProvider = ({ children }) => {
    const [files, setFiles] = useState(() => {
        const saved = localStorage.getItem('editor-files');
        return saved ? JSON.parse(saved) : INITIAL_FILES;
    });

    const [activeFileId, setActiveFileId] = useState(INITIAL_FILES[0].id);
    const [output, setOutput] = useState('');
    const [isRunning, setIsRunning] = useState(false);

    // Save to localStorage whenever files change
    useEffect(() => {
        localStorage.setItem('editor-files', JSON.stringify(files));
    }, [files]);

    const activeFile = files.find(f => f.id === activeFileId) || null;

    const handleFileSelect = (fileId) => {
        setActiveFileId(fileId);
    };

    const updateFileContent = (newContent) => {
        setFiles(prev => prev.map(f =>
            f.id === activeFileId ? { ...f, content: newContent } : f
        ));
    };

    const createFile = (name) => {
        const id = name; // simplified id
        const ext = name.split('.').pop();
        let language = 'text';
        if (ext === 'js') language = 'javascript';
        if (ext === 'py') language = 'python';
        if (ext === 'java') language = 'java';
        if (ext === 'cpp') language = 'cpp';
        if (ext === 'c') language = 'c';

        const newFile = {
            id,
            name,
            type: 'file',
            content: '',
            language
        };

        setFiles(prev => [...prev, newFile]);
        setActiveFileId(id);
    };

    const deleteFile = (fileId) => {
        setFiles(prev => prev.filter(f => f.id !== fileId));
        if (activeFileId === fileId) {
            setActiveFileId(null);
        }
    };

    const runCode = async () => {
        if (!activeFile) return;

        setIsRunning(true);
        setOutput('Running...\n');

        try {
            // enhanced language detection
            let language = 'javascript';
            if (activeFile.name.endsWith('.py')) language = 'python';
            if (activeFile.name.endsWith('.java')) language = 'java';
            if (activeFile.name.endsWith('.cpp')) language = 'cpp';
            if (activeFile.name.endsWith('.c')) language = 'c';

            const result = await executeCode(language, activeFile.content);

            let outputText = '';
            if (result.stdout) outputText += result.stdout;
            if (result.stderr) outputText += `\nError:\n${result.stderr}`;
            if (result.compile_output) outputText += `\nCompilation Error:\n${result.compile_output}`;

            if (!outputText) outputText = `Process finished with exit code ${result.exit_code || 0}`;

            setOutput(outputText);
        } catch (error) {
            setOutput(`Error: ${error.message || 'Execution failed'}`);
        } finally {
            setIsRunning(false);
        }
    };

    return (
        <EditorContext.Provider value={{
            files,
            activeFile,
            activeFileId,
            userCode: activeFile ? activeFile.content : '', // alias for editor consumption
            output,
            isRunning,
            handleFileSelect,
            updateFileContent,
            createFile,
            deleteFile,
            runCode
        }}>
            {children}
        </EditorContext.Provider>
    );
};

export const useEditor = () => {
    const context = useContext(EditorContext);
    if (context === undefined) {
        throw new Error('useEditor must be used within an EditorProvider');
    }
    return context;
};
