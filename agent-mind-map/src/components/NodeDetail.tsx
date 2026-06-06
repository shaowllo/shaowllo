import { motion, AnimatePresence } from 'framer-motion';
import { type ThoughtNode, typeColors, typeLabels } from '../data/agentThoughts';

interface Props {
  node: ThoughtNode | null;
  onClose: () => void;
}

export default function NodeDetail({ node, onClose }: Props) {
  if (!node) return null;

  const colors = typeColors[node.type] || typeColors.analysis;

  return (
    <AnimatePresence>
      <motion.div
        key={node.id}
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 40 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        style={{
          position: 'fixed',
          right: 24,
          top: 24,
          bottom: 24,
          width: 360,
          background: 'rgba(15, 23, 42, 0.95)',
          border: '1px solid rgba(148, 163, 184, 0.15)',
          borderRadius: 16,
          padding: 28,
          backdropFilter: 'blur(20px)',
          zIndex: 100,
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: colors.border,
              textTransform: 'uppercase',
              letterSpacing: 1,
            }}
          >
            {typeLabels[node.type]}
          </span>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: '#94a3b8',
              fontSize: 20,
              cursor: 'pointer',
              padding: 4,
              lineHeight: 1,
            }}
          >
            ×
          </button>
        </div>

        <h2 style={{ fontSize: 18, fontWeight: 600, color: '#f1f5f9', lineHeight: 1.5, margin: 0 }}>
          {node.content}
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <DetailRow label="状态" value={statusText(node.status)} color={statusColor(node.status)} />
          <DetailRow label="置信度" value={`${Math.round((node.confidence || 0) * 100)}%`} />
          <DetailRow label="深度层级" value={`${node.depth}`} />
          <DetailRow label="时间戳" value={`${node.timestamp}ms`} />
          {node.parentId && <DetailRow label="父节点" value={node.parentId} />}
        </div>

        <div
          style={{
            marginTop: 'auto',
            paddingTop: 20,
            borderTop: '1px solid rgba(148, 163, 184, 0.1)',
          }}
        >
          <div style={{ fontSize: 12, color: '#64748b', marginBottom: 8 }}>处理进度</div>
          <div
            style={{
              width: '100%',
              height: 6,
              background: 'rgba(148, 163, 184, 0.15)',
              borderRadius: 3,
              overflow: 'hidden',
            }}
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(node.confidence || 0) * 100}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              style={{
                height: '100%',
                background: colors.border,
                borderRadius: 3,
              }}
            />
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

function DetailRow({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <span style={{ fontSize: 13, color: '#64748b' }}>{label}</span>
      <span style={{ fontSize: 13, fontWeight: 500, color: color || '#e2e8f0' }}>{value}</span>
    </div>
  );
}

function statusText(status: string) {
  switch (status) {
    case 'active':
      return '进行中';
    case 'completed':
      return '已完成';
    case 'pending':
      return '待处理';
    case 'error':
      return '异常';
    default:
      return status;
  }
}

function statusColor(status: string) {
  switch (status) {
    case 'active':
      return '#22c55e';
    case 'completed':
      return '#6366f1';
    case 'pending':
      return '#94a3b8';
    case 'error':
      return '#ef4444';
    default:
      return '#e2e8f0';
  }
}
