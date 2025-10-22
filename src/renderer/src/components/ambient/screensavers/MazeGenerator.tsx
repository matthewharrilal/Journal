import React, { useState, useEffect, useRef } from 'react';

interface Cell {
  x: number;
  y: number;
  visited: boolean;
  walls: {
    top: boolean;
    right: boolean;
    bottom: boolean;
    left: boolean;
  };
}

interface MazeGeneratorProps {
  isActive: boolean;
  size: number; // Grid size (e.g., 20 for 20x20)
  drawSpeed: number; // Milliseconds per step
  position: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left' | 'center';
  resetInterval: number; // Reset and regenerate after this many milliseconds
}

const MazeGenerator: React.FC<MazeGeneratorProps> = ({
  isActive,
  size,
  drawSpeed,
  position,
  resetInterval,
}) => {
  const [maze, setMaze] = useState<Cell[][]>([]);
  const [currentCell, setCurrentCell] = useState<{ x: number; y: number } | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [lastReset, setLastReset] = useState<number>(Date.now());
  
  const stackRef = useRef<{ x: number; y: number }[]>([]);
  const intervalRef = useRef<NodeJS.Timeout>();
  const resetTimeoutRef = useRef<NodeJS.Timeout>();

  // Initialize empty maze
  const initializeMaze = (): Cell[][] => {
    const newMaze: Cell[][] = [];
    
    for (let y = 0; y < size; y++) {
      const row: Cell[] = [];
      for (let x = 0; x < size; x++) {
        row.push({
          x,
          y,
          visited: false,
          walls: {
            top: true,
            right: true,
            bottom: true,
            left: true,
          },
        });
      }
      newMaze.push(row);
    }
    
    return newMaze;
  };

  // Get unvisited neighbors
  const getUnvisitedNeighbors = (maze: Cell[][], x: number, y: number): Array<{ x: number; y: number; direction: string }> => {
    const neighbors: Array<{ x: number; y: number; direction: string }> = [];
    
    // Top
    if (y > 0 && !maze[y - 1][x].visited) {
      neighbors.push({ x, y: y - 1, direction: 'top' });
    }
    // Right
    if (x < size - 1 && !maze[y][x + 1].visited) {
      neighbors.push({ x: x + 1, y, direction: 'right' });
    }
    // Bottom
    if (y < size - 1 && !maze[y + 1][x].visited) {
      neighbors.push({ x, y: y + 1, direction: 'bottom' });
    }
    // Left
    if (x > 0 && !maze[y][x - 1].visited) {
      neighbors.push({ x: x - 1, y, direction: 'left' });
    }
    
    return neighbors;
  };

  // Remove wall between two cells
  const removeWall = (maze: Cell[][], x1: number, y1: number, x2: number, y2: number, direction: string) => {
    const cell1 = maze[y1][x1];
    const cell2 = maze[y2][x2];
    
    switch (direction) {
      case 'top':
        cell1.walls.top = false;
        cell2.walls.bottom = false;
        break;
      case 'right':
        cell1.walls.right = false;
        cell2.walls.left = false;
        break;
      case 'bottom':
        cell1.walls.bottom = false;
        cell2.walls.top = false;
        break;
      case 'left':
        cell1.walls.left = false;
        cell2.walls.right = false;
        break;
    }
  };

  // Generate maze step by step
  const generateMazeStep = () => {
    setMaze(prevMaze => {
      const newMaze = [...prevMaze];
      
      if (stackRef.current.length === 0) {
        // Start with a random cell
        const startX = Math.floor(Math.random() * size);
        const startY = Math.floor(Math.random() * size);
        newMaze[startY][startX].visited = true;
        stackRef.current.push({ x: startX, y: startY });
        setCurrentCell({ x: startX, y: startY });
        return newMaze;
      }
      
      const current = stackRef.current[stackRef.current.length - 1];
      const neighbors = getUnvisitedNeighbors(newMaze, current.x, current.y);
      
      if (neighbors.length > 0) {
        // Choose a random neighbor
        const neighbor = neighbors[Math.floor(Math.random() * neighbors.length)];
        
        // Remove wall between current and neighbor
        removeWall(newMaze, current.x, current.y, neighbor.x, neighbor.y, neighbor.direction);
        
        // Mark neighbor as visited and add to stack
        newMaze[neighbor.y][neighbor.x].visited = true;
        stackRef.current.push({ x: neighbor.x, y: neighbor.y });
        setCurrentCell({ x: neighbor.x, y: neighbor.y });
      } else {
        // Backtrack
        stackRef.current.pop();
        if (stackRef.current.length > 0) {
          const newCurrent = stackRef.current[stackRef.current.length - 1];
          setCurrentCell({ x: newCurrent.x, y: newCurrent.y });
        } else {
          // Maze is complete
          setIsGenerating(false);
          setIsComplete(true);
          setCurrentCell(null);
        }
      }
      
      return newMaze;
    });
  };

  // Start maze generation
  const startGeneration = () => {
    setMaze(initializeMaze());
    stackRef.current = [];
    setIsGenerating(true);
    setIsComplete(false);
    setCurrentCell(null);
    
    // Start generating step by step
    intervalRef.current = setInterval(generateMazeStep, drawSpeed);
  };

  // Reset maze
  const resetMaze = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    startGeneration();
    setLastReset(Date.now());
  };

  // Auto-reset timer
  useEffect(() => {
    if (isActive && isComplete) {
      resetTimeoutRef.current = setTimeout(() => {
        resetMaze();
      }, resetInterval);
    }
    
    return () => {
      if (resetTimeoutRef.current) {
        clearTimeout(resetTimeoutRef.current);
      }
    };
  }, [isActive, isComplete, resetInterval]);

  // Start/stop based on active state
  useEffect(() => {
    if (isActive) {
      startGeneration();
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      setMaze([]);
      setIsGenerating(false);
      setIsComplete(false);
      setCurrentCell(null);
    }
    
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isActive]);

  // Get position styles
  const getPositionStyle = () => {
    const cellSize = 8; // Size of each cell in pixels
    const mazeWidth = size * cellSize;
    const mazeHeight = size * cellSize;
    
    const baseStyle = {
      position: 'fixed' as const,
      width: `${mazeWidth}px`,
      height: `${mazeHeight}px`,
      pointerEvents: 'none' as const,
      zIndex: 1,
      fontFamily: 'VT323, monospace',
      fontSize: '8px',
      lineHeight: 1,
      color: '#00AA00', // CGA green
    };

    switch (position) {
      case 'bottom-right':
        return { ...baseStyle, bottom: '20px', right: '20px' };
      case 'bottom-left':
        return { ...baseStyle, bottom: '20px', left: '20px' };
      case 'top-right':
        return { ...baseStyle, top: '80px', right: '20px' };
      case 'top-left':
        return { ...baseStyle, top: '80px', left: '20px' };
      case 'center':
        return { 
          ...baseStyle, 
          top: '50%', 
          left: '50%', 
          transform: 'translate(-50%, -50%)' 
        };
      default:
        return { ...baseStyle, bottom: '20px', right: '20px' };
    }
  };

  if (!isActive || maze.length === 0) return null;

  const cellSize = 8;
  const lines: string[] = [];
  
  // Generate maze lines
  for (let y = 0; y < size; y++) {
    let line = '';
    for (let x = 0; x < size; x++) {
      const cell = maze[y][x];
      
      if (cell.visited) {
        // Current cell being processed
        if (currentCell && currentCell.x === x && currentCell.y === y) {
          line += '●'; // Current position
        } else {
          line += ' '; // Empty space (path)
        }
      } else {
        line += '█'; // Wall
      }
    }
    lines.push(line);
  }

  return (
    <div style={getPositionStyle()}>
      {lines.map((line, index) => (
        <div key={index} style={{ margin: 0, padding: 0 }}>
          {line}
        </div>
      ))}
    </div>
  );
};

export default MazeGenerator;
