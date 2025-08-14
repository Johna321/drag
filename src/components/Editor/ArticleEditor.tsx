import { useState } from 'react';
import { MarkdownEditor } from './MarkdownEditor';
import { FileText, Save } from 'lucide-react';

export const ArticleEditor: React.FC = () => {
  const [content, setContent] = useState(`# Welcome to Your Knowledge Base

This is your article editor where you can write full-fledged markdown articles.

## Features

- **Full Markdown Support**: Write with complete markdown syntax
- **Live Preview**: See your formatting in real-time
- **File Management**: Save articles as markdown files
- **Knowledge Graph Integration**: Articles contribute to your knowledge graph

## Getting Started

Start writing your thoughts, research, and ideas. The RAG system will analyze your content to build connections and extract entities.

### Code Blocks

\`\`\`javascript
console.log("Hello, Knowledge Graph!");
\`\`\`

### Math Support (Coming Soon)

$$E = mc^2$$

Happy writing!
`);

  const handleSave = () => {
    // TODO: Implement save functionality
    console.log('Saving article...');
  };

  return (
    <div className="h-full flex flex-col">
      <div className="border-b border-border px-8 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3 text-base">
          <FileText size={18} />
          <span className="font-mono">untitled.md</span>
        </div>
        <button
          onClick={handleSave}
          className="flex items-center space-x-2 px-4 py-2 text-sm bg-accent text-accent-foreground rounded hover:bg-accent/90 transition-colors"
        >
          <Save size={14} />
          <span>Save</span>
        </button>
      </div>
      
      <div className="flex-1">
        <MarkdownEditor value={content} onChange={setContent} />
      </div>
    </div>
  );
};