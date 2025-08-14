import { useState } from 'react';
import { Hash, Send, Terminal } from 'lucide-react';

interface Note {
  id: string;
  content: string;
  tags: string[];
  timestamp: Date;
}

export const NoteTaker: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [currentNote, setCurrentNote] = useState('');
  const [currentTags, setCurrentTags] = useState('');

  const addNote = () => {
    if (!currentNote.trim()) return;

    const newNote: Note = {
      id: Date.now().toString(),
      content: currentNote.trim(),
      tags: currentTags.split(',').map(tag => tag.trim()).filter(Boolean),
      timestamp: new Date(),
    };

    setNotes(prev => [newNote, ...prev]);
    setCurrentNote('');
    setCurrentTags('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      addNote();
    }
  };

  return (
    <div className="h-full flex flex-col p-8">
      <div className="mb-6">
        <h2 className="text-xl font-mono mb-6 text-foreground">Quick Notes</h2>

        <div className="space-y-4">
          <div>
            <textarea
              value={currentNote}
              onChange={(e) => setCurrentNote(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Capture your thoughts... (Ctrl+Enter to submit)"
              className="w-full h-36 p-4 bg-muted border border-border rounded text-foreground placeholder-muted-foreground font-mono text-sm resize-none focus:outline-none focus:border-accent transition-colors"
              autoFocus
            />
          </div>

        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3">
        <h3 className="text-base font-mono text-muted-foreground mb-4">
          Recent Notes ({notes.length})
        </h3>

        {notes.length === 0 ? (
          <div className="text-center text-muted-foreground font-mono text-sm py-12">
            <Terminal size={32} className="mx-auto mb-4 opacity-50" />
            <p className="mb-2">No notes yet. Start capturing your thoughts!</p>
            <p className="text-xs opacity-75">Use Ctrl+Enter to quickly submit notes</p>
          </div>
        ) : (
          notes.map((note) => (
            <div key={note.id} className="border border-border rounded p-4 hover:border-accent/50 hover:bg-muted/20 transition-colors">
              <div className="text-sm font-mono text-foreground mb-3 leading-relaxed">
                {note.content}
              </div>

              <div className="flex items-center justify-between text-xs text-muted-foreground font-mono">
                <div className="flex items-center space-x-2">
                  {note.tags.map(tag => (
                    <span key={tag} className="px-2 py-1 bg-muted rounded text-muted-foreground">
                      #{tag}
                    </span>
                  ))}
                </div>
                <span>{note.timestamp.toLocaleTimeString()}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
