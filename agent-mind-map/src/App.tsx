import { useState, useEffect } from 'react';
import MindMap from './components/MindMap';
import { initialThoughts, initialLinks, type ThoughtNode, type ThoughtLink } from './data/agentThoughts';

function App() {
  const [dimensions, setDimensions] = useState({ width: window.innerWidth, height: window.innerHeight });
  const [nodes, setNodes] = useState<ThoughtNode[]>(initialThoughts);
  const [links] = useState<ThoughtLink[]>(initialLinks);

  useEffect(() => {
    const handleResize = () => {
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Simulate dynamic thinking updates
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    const t1 = setTimeout(() => {
      setNodes((prev) =>
        prev.map((n) => (n.id === 't6' ? { ...n, status: 'completed' as const } : n))
      );
    }, 4000);
    timers.push(t1);

    const t2 = setTimeout(() => {
      setNodes((prev) =>
        prev.map((n) => (n.id === 't7' ? { ...n, status: 'active' as const } : n))
      );
    }, 5000);
    timers.push(t2);

    const t3 = setTimeout(() => {
      setNodes((prev) =>
        prev.map((n) =>
          n.id === 't7'
            ? { ...n, status: 'completed' as const }
            : n.id === 't8'
            ? { ...n, status: 'active' as const }
            : n
        )
      );
    }, 7000);
    timers.push(t3);

    const t4 = setTimeout(() => {
      setNodes((prev) =>
        prev.map((n) => (n.id === 't8' ? { ...n, status: 'completed' as const } : n))
      );
    }, 9000);
    timers.push(t4);

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <MindMap
      nodes={nodes}
      links={links}
      width={dimensions.width}
      height={dimensions.height}
    />
  );
}

export default App;
