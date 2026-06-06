import { motion } from 'framer-motion';
import { type ThoughtLink } from '../data/agentThoughts';

interface Props {
  link: ThoughtLink;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  isActive: boolean;
  delay: number;
}

export default function MindMapLink({ link, x1, y1, x2, y2, isActive, delay }: Props) {
  const midX = (x1 + x2) / 2;
  const midY = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.sqrt(dx * dx + dy * dy);

  const controlOffset = dist * 0.2;
  const cx = midX - dy * (controlOffset / dist) * 0.3;
  const cy = midY + dx * (controlOffset / dist) * 0.3;

  const path = `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;

  const strokeColor =
    link.type === 'feedback'
      ? '#f59e0b'
      : link.type === 'branch'
      ? '#a855f7'
      : '#64748b';

  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay }}
    >
      {/* Background line */}
      <path
        d={path}
        fill="none"
        stroke="rgba(30, 41, 59, 0.6)"
        strokeWidth={isActive ? 3 : 2}
      />

      {/* Animated flow line */}
      <motion.path
        d={path}
        fill="none"
        stroke={strokeColor}
        strokeWidth={isActive ? 2.5 : 1.5}
        strokeDasharray={isActive ? '8 6' : '4 8'}
        initial={{ strokeDashoffset: 0 }}
        animate={{ strokeDashoffset: -40 }}
        transition={{
          duration: isActive ? 1.2 : 2.5,
          repeat: Infinity,
          ease: 'linear',
        }}
        opacity={isActive ? 0.9 : 0.4}
      />

      {/* Direction arrow */}
      <polygon
        points={`${x2},${y2} ${x2 - 8},${y2 - 4} ${x2 - 8},${y2 + 4}`}
        fill={strokeColor}
        opacity={isActive ? 0.9 : 0.5}
        transform={`rotate(${(Math.atan2(y2 - cy, x2 - cx) * 180) / Math.PI} ${x2} ${y2})`}
      />
    </motion.g>
  );
}
