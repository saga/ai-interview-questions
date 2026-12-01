import type { KnowledgePriority } from '../../schemas/common';

/** 将内部优先级枚举转换为面向学习者的中文学习重点；不改变底层枚举、排序和统计。 */
export function knowledgePriorityLabel(priority: KnowledgePriority, _courseId?: string): string {
  switch (priority) {
    case 'P0': return '核心必学';
    case 'P1': return '重点掌握';
    case 'P2': return '扩展了解';
  }
}
