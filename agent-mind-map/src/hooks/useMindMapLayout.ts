import { useMemo } from 'react';
import { type ThoughtNode, type ThoughtLink } from '../data/agentThoughts';

export interface NodePosition {
  id: string;
  x: number;
  y: number;
  node: ThoughtNode;
}

export function useMindMapLayout(
  nodes: ThoughtNode[],
  links: ThoughtLink[],
  width: number,
  height: number
): NodePosition[] {
  return useMemo(() => {
    const nodeMap = new Map<string, ThoughtNode>();
    nodes.forEach((n) => nodeMap.set(n.id, n));

    const childrenMap = new Map<string, string[]>();
    links.forEach((l) => {
      if (!childrenMap.has(l.source)) childrenMap.set(l.source, []);
      childrenMap.get(l.source)!.push(l.target);
    });

    const positions: NodePosition[] = [];
    const placed = new Map<string, { x: number; y: number }>();

    const root = nodes.find((n) => n.type === 'root');
    if (!root) return positions;

    const centerX = width / 2;
    const centerY = height / 2;

    placed.set(root.id, { x: centerX, y: centerY });
    positions.push({ id: root.id, x: centerX, y: centerY, node: root });

    const levelRadius = Math.min(width, height) * 0.18;
    const maxRadius = Math.min(width, height) * 0.42;

    function placeChildren(parentId: string, parentAngle: number, angleRange: number, depth: number) {
      const children = childrenMap.get(parentId) || [];
      if (children.length === 0) return;

      const parentPos = placed.get(parentId)!;
      const radius = Math.min(levelRadius * (depth + 1), maxRadius);

      const validChildren = children.filter((id) => !placed.has(id));
      const count = validChildren.length;
      if (count === 0) return;

      const startAngle = parentAngle - angleRange / 2;
      const step = angleRange / Math.max(count, 1);

      validChildren.forEach((childId, i) => {
        const angle = startAngle + step * (i + 0.5);
        const rad = (angle * Math.PI) / 180;
        const x = parentPos.x + Math.cos(rad) * radius;
        const y = parentPos.y + Math.sin(rad) * radius;

        placed.set(childId, { x, y });
        const childNode = nodeMap.get(childId)!;
        positions.push({ id: childId, x, y, node: childNode });

        const childAngleRange = angleRange / Math.max(count, 1);
        placeChildren(childId, angle, childAngleRange * 1.8, depth + 1);
      });
    }

    const rootChildren = childrenMap.get(root.id) || [];
    const rootCount = rootChildren.length;
    if (rootCount > 0) {
      const angleStep = 360 / rootCount;
      rootChildren.forEach((childId, i) => {
        if (placed.has(childId)) return;
        const angle = angleStep * i - 90;
        const rad = (angle * Math.PI) / 180;
        const r = levelRadius;
        const x = centerX + Math.cos(rad) * r;
        const y = centerY + Math.sin(rad) * r;

        placed.set(childId, { x, y });
        const childNode = nodeMap.get(childId)!;
        positions.push({ id: childId, x, y, node: childNode });

        placeChildren(childId, angle, angleStep * 0.9, 1);
      });
    }

    return positions;
  }, [nodes, links, width, height]);
}
