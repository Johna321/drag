import { FC, useState, useEffect } from 'react';
import { Search, FileText, Terminal, Network, Plus, Home } from 'lucide-react';

interface Command {
  id: string;
  label: string;
  description: string;
  icon: React.ReactNode;
  action: () => void;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onModeChange: (mode: 'menu' | 'editor' | 'notes' | 'graph') => void;
}

export const CommandPalette: FC<CommandPaletteProps> = ({ isOpen, onClose, onModeChange }) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const commands: Command[] = [
    {
      id: 'menu',
      label: 'Main Menu',
      description: 'Return to main menu',
      icon: <Home size={16} />,
      action: () => {
        onModeChange('menu');
        onClose();
      },
    },
    {
      id: 'editor',
      label: 'Switch to Editor',
      description: 'Edit markdown articles',
      icon: <FileText size={16} />,
      action: () => {
        onModeChange('editor');
        onClose();
      },
    },
    {
      id: 'notes',
      label: 'Switch to Notes',
      description: 'Take quick notes',
      icon: <Terminal size={16} />,
      action: () => {
        onModeChange('notes');
        onClose();
      },
    },
    {
      id: 'graph',
      label: 'Switch to Graph',
      description: 'Explore knowledge graph',
      icon: <Network size={16} />,
      action: () => {
        onModeChange('graph');
        onClose();
      },
    },
    {
      id: 'new-note',
      label: 'New Note',
      description: 'Create a new note',
      icon: <Plus size={16} />,
      action: () => {
        // TODO: implement new note
        onClose();
      },
    },
  ];

  const filteredCommands = commands.filter(cmd =>
    cmd.label.toLowerCase().includes(query.toLowerCase()) ||
    cmd.description.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % filteredCommands.length);
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + filteredCommands.length) % filteredCommands.length);
        break;
      case 'Enter':
        e.preventDefault();
        if (filteredCommands[selectedIndex]) {
          filteredCommands[selectedIndex].action();
        }
        break;
      case 'Escape':
        e.preventDefault();
        onClose();
        break;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-start justify-center pt-32">
      <div className="w-full max-w-xl bg-background border border-border rounded shadow-lg">
        <div className="flex items-center px-6 py-4 border-b border-border">
          <Search size={18} className="text-muted-foreground mr-4" />
          <input
            type="text"
            placeholder="Search commands..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent outline-none text-foreground placeholder-muted-foreground font-mono text-base"
            autoFocus
          />
        </div>
        
        <div className="max-h-96 overflow-y-auto">
          {filteredCommands.map((command, index) => (
            <button
              key={command.id}
              onClick={command.action}
              className={`w-full flex items-center px-6 py-4 text-left hover:bg-muted/50 transition-colors ${
                index === selectedIndex ? 'bg-muted/50' : ''
              }`}
            >
              <div className="mr-4 text-muted-foreground">
                {command.icon}
              </div>
              <div className="flex-1">
                <div className="text-foreground font-mono text-base mb-1">{command.label}</div>
                <div className="text-muted-foreground font-mono text-sm">{command.description}</div>
              </div>
            </button>
          ))}
          
          {filteredCommands.length === 0 && (
            <div className="px-6 py-12 text-center text-muted-foreground font-mono">
              <p className="text-base mb-2">No commands found</p>
              <p className="text-sm opacity-75">Try a different search term</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};