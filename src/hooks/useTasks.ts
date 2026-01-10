import { useEffect, useMemo } from 'react';
import { useTaskStore } from '../store/taskStore';

/**
 * タスク管理用のカスタムフック
 */
export function useTasks() {
  const tasks = useTaskStore((state) => state.tasks);
  const isLoading = useTaskStore((state) => state.isLoading);
  const filter = useTaskStore((state) => state.filter);
  const sortBy = useTaskStore((state) => state.sortBy);
  const sortOrder = useTaskStore((state) => state.sortOrder);

  const loadTasks = useTaskStore((state) => state.loadTasks);
  const createTask = useTaskStore((state) => state.createTask);
  const updateTask = useTaskStore((state) => state.updateTask);
  const deleteTask = useTaskStore((state) => state.deleteTask);
  const completeTask = useTaskStore((state) => state.completeTask);
  const uncompleteTask = useTaskStore((state) => state.uncompleteTask);
  const archiveTask = useTaskStore((state) => state.archiveTask);
  const unarchiveTask = useTaskStore((state) => state.unarchiveTask);
  const setFilter = useTaskStore((state) => state.setFilter);
  const setSortBy = useTaskStore((state) => state.setSortBy);
  const setSortOrder = useTaskStore((state) => state.setSortOrder);
  const getTaskById = useTaskStore((state) => state.getTaskById);

  // 初回読み込み
  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  // フィルタ・ソート済みタスクを計算
  const filteredTasks = useMemo(() => {
    // フィルタリング
    const filtered = tasks.filter((task) => {
      // 検索クエリ
      if (filter.searchQuery) {
        const query = filter.searchQuery.toLowerCase();
        const matchesTitle = task.title.toLowerCase().includes(query);
        const matchesDescription = task.description?.toLowerCase().includes(query);
        const matchesTags = task.tags.some((tag) => tag.toLowerCase().includes(query));
        if (!matchesTitle && !matchesDescription && !matchesTags) {
          return false;
        }
      }

      // 優先度フィルタ
      if (filter.priority !== undefined && task.priority !== filter.priority) {
        return false;
      }

      // タグフィルタ
      if (filter.tags && filter.tags.length > 0) {
        const hasMatchingTag = filter.tags.some((filterTag) => task.tags.includes(filterTag));
        if (!hasMatchingTag) {
          return false;
        }
      }

      // 完了フィルタ
      if (filter.completed !== undefined && task.completed !== filter.completed) {
        return false;
      }

      // アーカイブフィルタ
      if (filter.archived !== undefined && task.archived !== filter.archived) {
        return false;
      }

      return true;
    });

    // ソート
    filtered.sort((a, b) => {
      let comparison = 0;

      switch (sortBy) {
        case 'createdAt':
          comparison = a.createdAt.getTime() - b.createdAt.getTime();
          break;
        case 'updatedAt':
          comparison = a.updatedAt.getTime() - b.updatedAt.getTime();
          break;
        case 'touchCount':
          comparison = a.touches.length - b.touches.length;
          break;
        case 'priority': {
          const priorityOrder = { high: 3, medium: 2, low: 1 };
          const aPriority = a.priority ? priorityOrder[a.priority] : 0;
          const bPriority = b.priority ? priorityOrder[b.priority] : 0;
          comparison = aPriority - bPriority;
          break;
        }
        case 'dueDate': {
          const aDate = a.dueDate?.getTime() || Infinity;
          const bDate = b.dueDate?.getTime() || Infinity;
          comparison = aDate - bDate;
          break;
        }
      }

      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return filtered;
  }, [tasks, filter, sortBy, sortOrder]);

  return {
    // データ
    tasks,
    isLoading,
    filteredTasks,

    // CRUD操作
    createTask,
    updateTask,
    deleteTask,
    getTaskById,

    // 完了・アーカイブ
    completeTask,
    uncompleteTask,
    archiveTask,
    unarchiveTask,

    // フィルタ・ソート
    filter,
    setFilter,
    sortBy,
    setSortBy,
    sortOrder,
    setSortOrder,
  };
}
