import { useEffect, useState } from 'react';
import { Terminal, Network, FileText, Dot } from 'lucide-react';

interface MainMenuProps {
  onModeChange: (mode: 'editor' | 'notes' | 'graph') => void;
  isCommandPaletteOpen?: boolean;
}

export const MainMenu: React.FC<MainMenuProps> = ({ onModeChange, isCommandPaletteOpen = false }) => {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Trigger fade-in animation
    const timer = setTimeout(() => setShowContent(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Only listen for keypresses when command palette is closed
    if (isCommandPaletteOpen) return;

    const handleKeyPress = (e: KeyboardEvent) => {
      // Ignore if any input is focused
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      switch (e.key.toLowerCase()) {
        case 'n':
          onModeChange('notes');
          break;
        case 'v':
          onModeChange('graph');
          break;
        case 'e':
          onModeChange('editor');
          break;
      }
    };

    window.addEventListener('keypress', handleKeyPress);
    return () => window.removeEventListener('keypress', handleKeyPress);
  }, [onModeChange, isCommandPaletteOpen]);

  const asciiArt = `
    ██████╗ ██████╗  █████╗  ██████╗ 
    ██╔══██╗██╔══██╗██╔══██╗██╔════╝ 
    ██║  ██║██████╔╝███████║██║  ███╗
    ██║  ██║██╔══██╗██╔══██║██║   ██║
    ██████╔╝██║  ██║██║  ██║╚██████╔╝
    ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝ 
  `.trim();

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-background text-foreground font-mono">
      <div className={`flex flex-col gap-12 text-center transition-opacity duration-1000 ${showContent ? 'opacity-100' : 'opacity-0'}`}>
        <div>
          {/* ASCII Art */}
          <pre className="text-accent text-xl mb-12 leading-tight animate-pulse">
            {asciiArt}
          </pre>
          {/* Tagline */}
          <p className="text-muted-foreground text-base mb-16">
            RAG-Powered Knowledge Management System
          </p>
        </div>

        <div className='gap-4'>

          {/* Menu Options */}
          <div className="flex flex-col items-center justify-center">
            <div className="space-y-6">
              <button
                onClick={() => onModeChange('notes')}
                className="group flex items-center space-x-6 mx-auto hover:text-accent transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <span className="text-accent opacity-60 group-hover:opacity-100 transition-opacity">
                    [N]
                  </span>
                  <div className='w-4' />
                  <span className="text-lg">Note Taking Mode</span>
                </div>
              </button>

              <button
                onClick={() => onModeChange('graph')}
                className="group flex items-center space-x-6 mx-auto hover:text-accent transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <span className="text-accent opacity-60 group-hover:opacity-100 transition-opacity">
                    [V]
                  </span>
                  <div className='w-4' />
                  <span className="text-lg">Graph View Mode</span>
                </div>
              </button>

              <button
                onClick={() => onModeChange('editor')}
                className="group flex items-center space-x-6 mx-auto hover:text-accent transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <span className="text-accent opacity-60 group-hover:opacity-100 transition-opacity">
                    [E]
                  </span>
                  <div className='w-4' />
                  <span className="text-lg">Editor Mode</span>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="flex flex-row items-center justify-center gap-4 mt-16 p-4 text-xs text-muted-foreground">
          <div>
            <span className="text-accent">[Ctrl+P]</span>
            <span className="ml-2 opacity-75">Command Palette</span>
          </div>
          <div>
            <span className="text-accent">[Esc]</span>
            <span className="ml-2 opacity-75">Return to Menu</span>
          </div>
        </div>
      </div>

      {/* Version footer */}
      <div className="absolute bottom-6 text-xs text-muted-foreground opacity-50">
        v0.1.0 • Built with Tauri + React
      </div>
    </div>
  );
};
