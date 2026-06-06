import { motion } from 'framer-motion';
import { type ThoughtNode, typeColors, typeLabels } from '../data/agentThoughts';

interface Props {
  node: ThoughtNode;
  x: number;
  y: number;
  isActive: boolean;
  onClick: () => void;
  delay: number;
}

export default function MindMapNode({ node, x, y, isActive, onClick, delay }: Props) {
  const colors = typeColors[node.type] || typeColors.analysis;
  const isRoot = node.type === 'root';

  const statusDot =
    node.status === 'active'
      ? '#22c55e'
      : node.status === 'completed'
      ? '#6366f1'
      : node.status === 'error'
      ? '#ef4444'
      : '#94a3b8';

  return (
    <motion.g
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      style={{ cursor: 'pointer' }}
      onClick={onClick}
    >
      {/* Glow effect */}
      {isActive && (
        <motion.circle
          cx={x}
          cy={y}
          r={isRoot ? 70 : 55}
          fill="none"
          stroke={colors.glow}
          strokeWidth={2}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      )}

      {/* Node background */}
      <rect
        x={x - (isRoot ? 120 : 100)}
        y={y - 28}
        width={isRoot ? 240 : 200}
        height={56}
        rx={12}
        fill={isActive ? colors.bg : 'rgba(15, 23, 42, 0.85)'}
        stroke={isActive ? colors.border : 'rgba(148, 163, 184, 0.25)'}
        strokeWidth={isActive ? 2 : 1}
        style={{
          filter: isActive
            ? `drop-shadow(0 0 12px ${colors.glow})`
            : 'drop-shadow(0 2px 8px rgba(0,0,0,0.3))',
        }}
      />

      {/* Type indicator bar */}
      <rect
        x={x - (isRoot ? 120 : 100)}
        y={y - 28}
        width={4}
        height={56}
        rx={2}
        fill={colors.border}
      />

      {/* Status dot */}
      <circle cx={x - (isRoot ? 108 : 88)} cy={y} r={5} fill={statusDot}>
        {node.status === 'active' && (
          <animate attributeName="opacity" values="1;0.4;1" dur="1.5s" repeatCount="indefinite" />
        )}
      </circle>

      {/* Type label */}
      <text
        x={x - (isRoot ? 96 : 76)}
        y={y - 8}
        fill={colors.border}
        fontSize={11}
        fontWeight={600}
      >
        {typeLabels[node.type]}
      </text>

      {/* Content */}
      <text
        x={x - (isRoot ? 96 : 76)}
        y={y + 10}
        fill={isActive ? '#f1f5f9' : '#cbd5e1'}
        fontSize={isRoot ? 13 : 12}
        fontWeight={isRoot ? 600 : 400}
      >
        {node.content.length > 18 ? node.content.slice(0, 18) + '...' : node.content}
      </text>

      {/* Confidence bar */}
      {node.confidence !== undefined && (
        <g>
          <rect
            x={x - (isRoot ? 96 : 76)}
            y={y + 18}
            width={40}
            height={3}
            rx={1.5}
            fill="rgba(148, 163, 184, 0.2)"
          />
          <rect
            x={x - (isRoot ? 96 : 76)}
            y={y + 18}
            width={40 * node.confidence}
            height={3}
            rx={1.5}
            fill={colors.border}
            opacity={0.8}
          />
        </g>
      )}
    </motion.g>
  );
}
