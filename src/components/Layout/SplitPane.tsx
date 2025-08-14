import { FC, ReactNode, useState, useCallback } from 'react';

interface SplitPaneProps {
  left: ReactNode;
  right: ReactNode;
  defaultSize?: number;
  minSize?: number;
  maxSize?: number;
}

export const SplitPane: FC<SplitPaneProps> = ({ 
  left, 
  right, 
  defaultSize = 50, 
  minSize = 20, 
  maxSize = 80 
}) => {
  const [splitPos, setSplitPos] = useState(defaultSize);
  const [isDragging, setIsDragging] = useState(false);

  const handleMouseDown = useCallback(() => {
    setIsDragging(true);
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging) return;
    
    const container = e.currentTarget as HTMLElement;
    const rect = container.getBoundingClientRect();
    const newPos = ((e.clientX - rect.left) / rect.width) * 100;
    
    setSplitPos(Math.min(Math.max(newPos, minSize), maxSize));
  }, [isDragging, minSize, maxSize]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  return (
    <div 
      className="flex h-full w-full"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <div 
        className="h-full border-r border-border overflow-hidden"
        style={{ width: `${splitPos}%` }}
      >
        {left}
      </div>
      
      <div
        className="w-1 cursor-col-resize bg-border hover:bg-accent transition-colors"
        onMouseDown={handleMouseDown}
      />
      
      <div 
        className="h-full flex-1 overflow-hidden"
        style={{ width: `${100 - splitPos - 0.1}%` }}
      >
        {right}
      </div>
    </div>
  );
};