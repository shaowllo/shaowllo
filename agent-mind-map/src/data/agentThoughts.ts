export interface ThoughtNode {
  id: string;
  content: string;
  type: 'root' | 'analysis' | 'plan' | 'action' | 'reflection' | 'conclusion';
  status: 'pending' | 'active' | 'completed' | 'error';
  timestamp: number;
  depth: number;
  parentId?: string;
  confidence?: number;
}

export interface ThoughtLink {
  source: string;
  target: string;
  type: 'flow' | 'branch' | 'feedback';
}

export const initialThoughts: ThoughtNode[] = [
  {
    id: 'root',
    content: '用户请求：帮我分析这份销售数据并给出优化建议',
    type: 'root',
    status: 'completed',
    timestamp: 0,
    depth: 0,
    confidence: 1,
  },
  {
    id: 't1',
    content: '理解任务意图：数据分析 + 商业建议',
    type: 'analysis',
    status: 'completed',
    timestamp: 500,
    depth: 1,
    parentId: 'root',
    confidence: 0.95,
  },
  {
    id: 't2',
    content: '检查数据完整性：发现3个缺失值',
    type: 'analysis',
    status: 'completed',
    timestamp: 1200,
    depth: 1,
    parentId: 'root',
    confidence: 0.88,
  },
  {
    id: 't3',
    content: '制定分析计划：描述统计 → 趋势分析 → 归因分析',
    type: 'plan',
    status: 'completed',
    timestamp: 2000,
    depth: 1,
    parentId: 'root',
    confidence: 0.92,
  },
  {
    id: 't4',
    content: '执行描述统计：均值 12.5万，标准差 3.2万',
    type: 'action',
    status: 'completed',
    timestamp: 3500,
    depth: 2,
    parentId: 't3',
    confidence: 0.97,
  },
  {
    id: 't5',
    content: '趋势分析：Q3环比下降8%，需关注',
    type: 'action',
    status: 'completed',
    timestamp: 4800,
    depth: 2,
    parentId: 't3',
    confidence: 0.85,
  },
  {
    id: 't6',
    content: '归因分析：客户流失率上升是主因',
    type: 'action',
    status: 'active',
    timestamp: 6200,
    depth: 2,
    parentId: 't3',
    confidence: 0.78,
  },
  {
    id: 't7',
    content: '反思：是否需要对比行业基准？',
    type: 'reflection',
    status: 'pending',
    timestamp: 7500,
    depth: 2,
    parentId: 't3',
    confidence: 0.65,
  },
  {
    id: 't8',
    content: '生成建议：1.优化客户留存策略 2.拓展高价值渠道',
    type: 'conclusion',
    status: 'pending',
    timestamp: 9000,
    depth: 1,
    parentId: 'root',
    confidence: 0.82,
  },
];

export const initialLinks: ThoughtLink[] = [
  { source: 'root', target: 't1', type: 'flow' },
  { source: 'root', target: 't2', type: 'flow' },
  { source: 'root', target: 't3', type: 'flow' },
  { source: 't3', target: 't4', type: 'branch' },
  { source: 't3', target: 't5', type: 'branch' },
  { source: 't3', target: 't6', type: 'branch' },
  { source: 't3', target: 't7', type: 'branch' },
  { source: 't6', target: 't7', type: 'feedback' },
  { source: 't1', target: 't8', type: 'flow' },
  { source: 't5', target: 't8', type: 'flow' },
];

export const typeColors: Record<string, { bg: string; border: string; glow: string }> = {
  root: { bg: 'rgba(99, 102, 241, 0.15)', border: '#6366f1', glow: 'rgba(99, 102, 241, 0.4)' },
  analysis: { bg: 'rgba(59, 130, 246, 0.15)', border: '#3b82f6', glow: 'rgba(59, 130, 246, 0.4)' },
  plan: { bg: 'rgba(168, 85, 247, 0.15)', border: '#a855f7', glow: 'rgba(168, 85, 247, 0.4)' },
  action: { bg: 'rgba(34, 197, 94, 0.15)', border: '#22c55e', glow: 'rgba(34, 197, 94, 0.4)' },
  reflection: { bg: 'rgba(245, 158, 11, 0.15)', border: '#f59e0b', glow: 'rgba(245, 158, 11, 0.4)' },
  conclusion: { bg: 'rgba(236, 72, 153, 0.15)', border: '#ec4899', glow: 'rgba(236, 72, 153, 0.4)' },
};

export const typeLabels: Record<string, string> = {
  root: '任务',
  analysis: '分析',
  plan: '计划',
  action: '执行',
  reflection: '反思',
  conclusion: '结论',
};
