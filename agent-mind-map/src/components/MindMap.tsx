import { useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { type ThoughtNode, type ThoughtLink } from '../data/agentThoughts';
import { useMindMapLayout } from '../hooks/useMindMapLayout';
import MindMapNode from './MindMapNode';
import MindMapLink from './MindMapLink';
import NodeDetail from './NodeDetail';
import Legend from './Legend';
import Background from './Background';

interface Props {
  nodes: ThoughtNode[];
  links: ThoughtLink[];
  width: number;
  height: number;
}

export default function MindMap({ nodes, links, width, height }: Props) {
  const positions = useMindMapLayout(nodes, links, width, height);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  const posMap = new Map(positions.map((p) => [p.id, p]));

  // Simulate thinking progress
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          return 100;
        }
        return p + 2;
      });
    }, 120);
    return () => clearInterval(interval);
  }, []);

  // Auto-highlight active node based on progress
  useEffect(() => {
    const activeNodes = nodes.filter((n) => n.status === 'active');
    if (activeNodes.length > 0) {
      setActiveId(activeNodes[0].id);
    } else {
      const completed = nodes.filter((n) => n.status === 'completed');
      if (completed.length > 0) {
        setActiveId(completed[completed.length - 1].id);
      }
    }
  }, [nodes]);

  const handleNodeClick = useCallback((id: string) => {
    setSelectedId((prev) => (prev === id ? null : id));
  }, []);

  const selectedNode = selectedId ? nodes.find((n) => n.id === selectedId) || null : null;

  return (
    <div style={{ position: 'relative', width, height, overflow: 'hidden' }}>
      <Background />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          position: 'fixed',
          top: 24,
          left: 24,
          zIndex: 100,
        }}
      >
        <h1
          style={{
            fontSize: 22,
            fontWeight: 700,
            color: '#f1f5f9',
            margin: 0,
            letterSpacing: -0.5,
          }}
        >
          Agent 思维可视化
        </h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 10 }}>
          <div
            style={{
              width: 160,
              height: 4,
              background: 'rgba(148, 163, 184, 0.15)',
              borderRadius: 2,
              overflow: 'hidden',
            }}
          >
            <motion.div
              style={{
                height: '100%',
                background: 'linear-gradient(90deg, #6366f1, #a855f7)',
                borderRadius: 2,
              }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <span style={{ fontSize: 12, color: '#64748b' }}>{progress}%</span>
        </div>
      </motion.div>

      {/* SVG Canvas */}
      <svg
        width={width}
        height={height}
        style={{ position: 'relative', zIndex: 1 }}
        viewBox={`0 0 ${width} ${height}`}
      >
        {/* Links */}
        {links.map((link, i) => {
          const source = posMap.get(link.source);
          const target = posMap.get(link.target);
          if (!source || !target) return null;

          const isActive = activeId === link.source || activeId === link.target;
          return (
            <MindMapLink
              key={`${link.source}-${link.target}`}
              link={link}
              x1={source.x}
              y1={source.y}
              x2={target.x}
              y2={target.y}
              isActive={isActive}
              delay={0.3 + i * 0.08}
            />
          );
        })}

        {/* Nodes */}
        {positions.map((pos, i) => (
          <MindMapNode
            key={pos.id}
            node={pos.node}
            x={pos.x}
            y={pos.y}
            isActive={activeId === pos.id || selectedId === pos.id}
            onClick={() => handleNodeClick(pos.id)}
            delay={0.1 + i * 0.1}
          />
        ))}
      </svg>

      {/* Legend */}
      <Legend />

      {/* Node Detail Panel */}
      <NodeDetail node={selectedNode} onClose={() => setSelectedId(null)} />
    </div>
  );
}
