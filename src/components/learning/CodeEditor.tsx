import React, { useRef, useEffect } from 'react';
import Editor, { Monaco } from '@monaco-editor/react';
import { InkButton } from '../ui/InkButton';
import { Play, RotateCcw } from 'lucide-react';
import { useAppStore } from '@/store';

interface CodeEditorProps {
  initialCode: string;
  onChange?: (value: string) => void;
  onRun?: (code: string) => void;
  onReset?: () => void;
  readOnly?: boolean;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
  initialCode,
  onChange,
  onRun,
  onReset,
  readOnly = false
}) => {
  const editorRef = useRef<any>(null);
  const monacoRef = useRef<Monaco | null>(null);
  const { theme } = useAppStore();

  const handleEditorDidMount = (editor: any, monaco: Monaco) => {
    editorRef.current = editor;
    monacoRef.current = monaco;

    // Define Ink Wash Theme (Light)
    monaco.editor.defineTheme('ink-wash-light', {
      base: 'vs',
      inherit: true,
      rules: [
        { token: 'comment', foreground: '888888', fontStyle: 'italic' },
        { token: 'keyword', foreground: 'C23B22', fontStyle: 'bold' }, // Ink Red
        { token: 'string', foreground: '3E5F8A' }, // Ink Blue
        { token: 'number', foreground: '2C2C2C' },
        { token: 'type', foreground: '2C2C2C', fontStyle: 'bold' },
      ],
      colors: {
        'editor.background': '#faf9f6', // Isabelline
        'editor.foreground': '#1a1a1a',
        'editor.lineHighlightBackground': '#EBE6D8',
        'editorCursor.foreground': '#C23B22',
        'editor.selectionBackground': '#C23B2233',
      }
    });

    // Define Ink Wash Theme (Dark)
    monaco.editor.defineTheme('ink-wash-dark', {
      base: 'vs-dark',
      inherit: true,
      rules: [
        { token: 'comment', foreground: '6b7280', fontStyle: 'italic' },
        { token: 'keyword', foreground: 'ef4444', fontStyle: 'bold' }, // Brighter Red
        { token: 'string', foreground: '60a5fa' }, // Light Blue
        { token: 'number', foreground: 'e5e7eb' },
        { token: 'type', foreground: 'e5e7eb', fontStyle: 'bold' },
      ],
      colors: {
        'editor.background': '#1a1a1a', // Dark Charcoal
        'editor.foreground': '#faf9f6',
        'editor.lineHighlightBackground': '#2a2a2a',
        'editorCursor.foreground': '#ef4444',
        'editor.selectionBackground': '#ef444433',
      }
    });

    monaco.editor.setTheme(theme === 'dark' ? 'ink-wash-dark' : 'ink-wash-light');
  };

  // Update theme dynamically
  useEffect(() => {
    if (monacoRef.current) {
      monacoRef.current.editor.setTheme(theme === 'dark' ? 'ink-wash-dark' : 'ink-wash-light');
    }
  }, [theme]);

  return (
    <div className="flex flex-col h-full border border-ink-gray/50 dark:border-ink-dark-border rounded-lg overflow-hidden bg-ink-bg dark:bg-ink-dark-surface transition-colors duration-300">
      {/* Toolbar */}
      <div className="flex items-center justify-between p-2 bg-ink-gray/10 dark:bg-white/5 border-b border-ink-gray/50 dark:border-ink-dark-border">
        <span className="font-mono text-xs text-ink-black/60 dark:text-white/60">main.c</span>
        <div className="flex gap-2">
          {onReset && (
            <button
              onClick={onReset}
              className="p-1 hover:bg-ink-gray/20 dark:hover:bg-white/10 rounded text-ink-black/60 dark:text-white/60"
              title="Reset Code"
            >
              <RotateCcw size={16} />
            </button>
          )}
          {onRun && (
            <InkButton
              variant="primary"
              className="!py-1 !px-3 !text-xs"
              onClick={() => onRun(editorRef.current?.getValue() || '')}
              icon={<Play size={14} />}
            >
              Run
            </InkButton>
          )}
        </div>
      </div>

      {/* Editor Area */}
      <div className="flex-1 min-h-[300px]">
        <Editor
          height="100%"
          defaultLanguage="c"
          defaultValue={initialCode}
          value={initialCode}
          onChange={(value) => onChange?.(value || '')}
          onMount={handleEditorDidMount}
          options={{
            minimap: { enabled: false },
            fontSize: 16,
            lineHeight: 26,
            fontFamily: "'Fira Code', 'JetBrains Mono', monospace",
            lineNumbers: 'on',
            scrollBeyondLastLine: false,
            readOnly: readOnly,
            renderLineHighlight: 'all',
            padding: { top: 16, bottom: 16 },
            theme: theme === 'dark' ? 'ink-wash-dark' : 'ink-wash-light',
            automaticLayout: true,
          }}
        />
      </div>
    </div>
  );
};
