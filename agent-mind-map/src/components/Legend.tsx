import { motion } from 'framer-motion';
import { typeColors, typeLabels } from '../data/agentThoughts';

export default function Legend() {
  const types = Object.entries(typeLabels);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 1.2 }}
      style={{
        position: 'fixed',
        left: 24,
        bottom: 24,
        background: 'rgba(15, 23, 42, 0.9)',
        border: '1px solid rgba(148, 163, 184, 0.12)',
        borderRadius: 12,
        padding: '16px 20px',
        backdropFilter: 'blur(16px)',
        zIndex: 100,
      }}
    >
      <div style={{ fontSize: 12, fontWeight: 600, color: '#94a3b8', marginBottom: 12, letterSpacing: 0.5 }}>
        思维节点类型
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {types.map(([type, label]) => {
          const colors = typeColors[type];
          return (
            <div key={type} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: 4,
                  background: colors.border,
                  boxShadow: `0 0 8px ${colors.glow}`,
                }}
              />
              <span style={{ fontSize: 13, color: '#cbd5e1' }}>{label}</span>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
