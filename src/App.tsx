import { useState, useEffect } from 'react';
import './globals.css';
import { ThemeProvider } from './contexts/ThemeContext';
import { StatusBar } from './components/Layout/StatusBar';
import { SplitPane } from './components/Layout/SplitPane';
import { CommandPalette } from './components/Layout/CommandPalette';
import { ArticleEditor } from './components/Editor/ArticleEditor';
import { NoteTaker } from './components/Notes/NoteTaker';
import { KnowledgeGraph } from './components/Graph/KnowledgeGraph';
import { MainMenu } from './components/MainMenu/MainMenu';

type Mode = 'menu' | 'editor' | 'notes' | 'graph';

function AppContent() {
  const [mode, setMode] = useState<Mode>('menu');
  const [showCommandPalette, setShowCommandPalette] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
        e.preventDefault();
        setShowCommandPalette(true);
      }
      if (e.key === 'Escape') {
        if (showCommandPalette) {
          setShowCommandPalette(false);
        } else if (mode !== 'menu') {
          setMode('menu');
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mode, showCommandPalette]);

  const renderLeftPane = () => {
    switch (mode) {
      case 'editor':
        return <ArticleEditor />;
      case 'notes':
        return <NoteTaker />;
      case 'graph':
        return <KnowledgeGraph />;
    }
  };

  const renderRightPane = () => {
    return (
      <div></div>
    );
  };

  // Show main menu without status bar
  if (mode === 'menu') {
    return (
      <>
        <MainMenu 
          onModeChange={setMode} 
          isCommandPaletteOpen={showCommandPalette}
        />
        <CommandPalette
          isOpen={showCommandPalette}
          onClose={() => setShowCommandPalette(false)}
          onModeChange={setMode}
        />
      </>
    );
  }

  // Show the selected mode with status bar
  return (
    <div className="h-screen flex flex-col bg-background text-foreground font-mono">
      <div className="flex-1 overflow-hidden p-8">
        <div className="h-full bg-background border border-border rounded-lg overflow-hidden">
          {renderLeftPane()}
        </div>
      </div>

      <StatusBar mode={mode as 'editor' | 'notes' | 'graph'} onModeChange={setMode} />

      <CommandPalette
        isOpen={showCommandPalette}
        onClose={() => setShowCommandPalette(false)}
        onModeChange={setMode}
      />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
