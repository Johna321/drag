import { FC, useState } from 'react';
import { Terminal, FileText, Network, Settings, ChevronUp, Home } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

interface StatusBarProps {
  mode: 'editor' | 'notes' | 'graph';
  onModeChange: (mode: 'menu' | 'editor' | 'notes' | 'graph') => void;
}

export const StatusBar: FC<StatusBarProps> = ({ mode, onModeChange }) => {
  const { currentTheme, theme, setTheme, availableThemes } = useTheme();
  const [showThemeSelector, setShowThemeSelector] = useState(false);

  return (
    <div className="h-8 bg-background border-t border-border flex items-center justify-between px-4 text-xs font-mono relative">
      <div className="flex items-center space-x-4">
        <button
          onClick={() => onModeChange('menu')}
          className="flex items-center space-x-2 px-3 py-1.5 rounded hover:bg-muted/50 transition-colors text-muted-foreground hover:text-accent"
        >
          <Home size={14} />
          <span>MENU</span>
        </button>
        
        <div className="w-px h-5 bg-border" />
        
        <button
          onClick={() => onModeChange('editor')}
          className={`flex items-center space-x-2 px-3 py-1.5 rounded hover:bg-muted/50 transition-colors ${
            mode === 'editor' ? 'text-accent' : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          <FileText size={14} />
          <span>EDITOR</span>
        </button>
        <button
          onClick={() => onModeChange('notes')}
          className={`flex items-center space-x-2 px-3 py-1.5 rounded hover:bg-muted/50 transition-colors ${
            mode === 'notes' ? 'text-accent' : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          <Terminal size={14} />
          <span>NOTES</span>
        </button>
        <button
          onClick={() => onModeChange('graph')}
          className={`flex items-center space-x-2 px-3 py-1.5 rounded hover:bg-muted/50 transition-colors ${
            mode === 'graph' ? 'text-accent' : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          <Network size={14} />
          <span>GRAPH</span>
        </button>
      </div>
      
      <div className="flex items-center space-x-2 text-muted-foreground relative">
        <button
          onClick={() => setShowThemeSelector(!showThemeSelector)}
          className="flex items-center space-x-2 px-3 py-1.5 rounded hover:bg-muted/50 hover:text-foreground transition-colors"
        >
          <span>{theme.name}</span>
          <ChevronUp size={14} className={`transition-transform ${showThemeSelector ? 'rotate-180' : ''}`} />
        </button>
        
        {showThemeSelector && (
          <div className="absolute bottom-8 right-0 bg-background border border-border shadow-lg min-w-36 rounded">
            {Object.entries(availableThemes).map(([key, themeOption]) => (
              <button
                key={key}
                onClick={() => {
                  setTheme(key);
                  setShowThemeSelector(false);
                }}
                className={`w-full text-left px-4 py-3 text-xs hover:bg-muted/50 transition-colors first:rounded-t last:rounded-b ${
                  currentTheme === key ? 'text-accent bg-muted/30' : 'text-foreground'
                }`}
              >
                {themeOption.name}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};