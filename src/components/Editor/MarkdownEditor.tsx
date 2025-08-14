import { useEffect, useRef } from 'react';
import { EditorView, basicSetup } from 'codemirror';
import { EditorState } from '@codemirror/state';
import { markdown } from '@codemirror/lang-markdown';
import { oneDark } from '@codemirror/theme-one-dark';
import { useTheme } from '../../contexts/ThemeContext';

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export const MarkdownEditor: React.FC<MarkdownEditorProps> = ({
  value,
  onChange,
  placeholder = 'Start writing...'
}) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView>();
  const { currentTheme } = useTheme();

  useEffect(() => {
    if (!editorRef.current) return;

    const state = EditorState.create({
      doc: value,
      extensions: [
        basicSetup,
        markdown(),
        currentTheme === 'terminal' ? [] : oneDark,
        EditorView.updateListener.of((update) => {
          if (update.docChanged) {
            onChange(update.state.doc.toString());
          }
        }),
        EditorView.theme({
          '&': {
            height: '100%',
            backgroundColor: 'var(--color-background)',
            color: 'var(--color-foreground)',
          },
          '.cm-content': {
            padding: '32px',
            fontFamily: 'var(--font-mono)',
            minHeight: '100%',
          },
          '.cm-focused': {
            outline: 'none',
          },
          '.cm-editor': {
            height: '100%',
          },
          '.cm-scroller': {
            height: '100%',
          },
          '.cm-line': {
            lineHeight: '1.6',
          },
          '&.cm-focused .cm-selectionBackground': {
            backgroundColor: 'var(--color-selection)',
          },
          '.cm-activeLine': {
            backgroundColor: 'transparent',
          },
          '.cm-cursor': {
            borderLeftColor: 'var(--color-accent)',
          },
          // Markdown syntax highlighting
          '.cm-keyword': { color: 'var(--color-keyword)' },
          '.cm-string': { color: 'var(--color-string)' },
          '.cm-comment': { color: 'var(--color-comment)' },
          '.cm-variable': { color: 'var(--color-variable)' },
          '.cm-function': { color: 'var(--color-function)' },
          // Markdown-specific styles
          '.tok-heading': { 
            color: 'var(--color-accent)',
            fontWeight: 'bold',
          },
          '.tok-emphasis': { 
            fontStyle: 'italic',
            color: 'var(--color-variable)',
          },
          '.tok-strong': { 
            fontWeight: 'bold',
            color: 'var(--color-foreground)',
          },
          '.tok-link': { 
            color: 'var(--color-info)',
            textDecoration: 'underline',
          },
          '.tok-code': { 
            backgroundColor: 'var(--color-muted)',
            color: 'var(--color-success)',
            padding: '2px 4px',
            borderRadius: '2px',
            fontFamily: 'inherit',
          },
          '.tok-codeBlock': {
            backgroundColor: 'var(--color-muted)',
            color: 'var(--color-success)',
            padding: '8px',
            borderRadius: '4px',
            display: 'block',
          },
        }),
      ],
    });

    const view = new EditorView({
      state,
      parent: editorRef.current,
    });

    viewRef.current = view;

    return () => {
      view.destroy();
    };
  }, []);

  // Update editor content when value prop changes
  useEffect(() => {
    if (viewRef.current && viewRef.current.state.doc.toString() !== value) {
      viewRef.current.dispatch({
        changes: {
          from: 0,
          to: viewRef.current.state.doc.length,
          insert: value,
        },
      });
    }
  }, [value]);

  return (
    <div className="h-full w-full">
      <div ref={editorRef} className="h-full w-full" />
    </div>
  );
};