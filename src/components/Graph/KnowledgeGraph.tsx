import { useEffect, useRef } from 'react';
import { Network, Circle, Square } from 'lucide-react';

export const KnowledgeGraph: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    // TODO: Implement D3.js force-directed graph
    // This is a placeholder for the actual graph implementation
  }, []);

  return (
    <div className="h-full flex flex-col p-8">
      <div className="mb-6">
        <h2 className="text-xl font-mono mb-3 text-foreground">Knowledge Graph</h2>
        <p className="text-muted-foreground text-base font-mono">
          Explore connections between your notes and articles
        </p>
      </div>

      <div className="flex-1 border border-border rounded relative">
        <svg
          ref={svgRef}
          className="w-full h-full"
          style={{ background: 'var(--color-background)' }}
        >
          {/* Placeholder nodes and edges */}
          <defs>
            <marker
              id="arrowhead"
              markerWidth="10"
              markerHeight="7"
              refX="9"
              refY="3.5"
              orient="auto"
            >
              <polygon
                points="0 0, 10 3.5, 0 7"
                fill="var(--color-muted-foreground)"
              />
            </marker>
          </defs>

          {/* Example edges */}
          <line
            x1="100"
            y1="100"
            x2="200"
            y2="150"
            stroke="var(--color-muted-foreground)"
            strokeWidth="1"
            markerEnd="url(#arrowhead)"
          />
          <line
            x1="200"
            y1="150"
            x2="300"
            y2="100"
            stroke="var(--color-muted-foreground)"
            strokeWidth="1"
            markerEnd="url(#arrowhead)"
          />
          <line
            x1="100"
            y1="100"
            x2="300"
            y2="100"
            stroke="var(--color-muted-foreground)"
            strokeWidth="2"
            markerEnd="url(#arrowhead)"
          />

          {/* Example nodes */}
          <circle
            cx="100"
            cy="100"
            r="20"
            fill="var(--color-accent)"
            stroke="var(--color-foreground)"
            strokeWidth="2"
            className="cursor-pointer"
          />
          <text
            x="100"
            y="105"
            textAnchor="middle"
            fill="var(--color-accent-foreground)"
            fontSize="10"
            fontFamily="monospace"
          >
            AI
          </text>

          <circle
            cx="200"
            cy="150"
            r="15"
            fill="var(--color-info)"
            stroke="var(--color-foreground)"
            strokeWidth="1"
            className="cursor-pointer"
          />
          <text
            x="200"
            y="154"
            textAnchor="middle"
            fill="var(--color-background)"
            fontSize="8"
            fontFamily="monospace"
          >
            ML
          </text>

          <circle
            cx="300"
            cy="100"
            r="18"
            fill="var(--color-success)"
            stroke="var(--color-foreground)"
            strokeWidth="2"
            className="cursor-pointer"
          />
          <text
            x="300"
            y="105"
            textAnchor="middle"
            fill="var(--color-background)"
            fontSize="9"
            fontFamily="monospace"
          >
            RAG
          </text>
        </svg>

        {/* Overlay message */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center text-muted-foreground font-mono">
            <p className="text-base mb-2">Graph visualization will be built with D3.js</p>
            <p className="text-sm opacity-75">Placeholder nodes shown above</p>
          </div>
        </div>
      </div>

      <div className="mt-6 text-sm font-mono text-muted-foreground">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <Circle size={12} className="text-accent" />
            <span>Entities</span>
          </div>
          <div className="flex items-center space-x-2">
            <Square size={12} className="text-info" />
            <span>Communities</span>
          </div>
          <span className="ml-auto">
            Click nodes to explore • Drag to reorganize
          </span>
        </div>
      </div>
    </div>
  );
};
