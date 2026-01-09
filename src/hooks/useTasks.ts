import { useEffect } from 'react';
import { useTaskStore } from '../store/taskStore';

/**
 * タスク管理用のカスタムフック
 */
export function useTasks() {
  const {
    tasks,
    isLoading,
    loadTasks,
    createTask,
    updateTask,
    deleteTask,
    completeTask,
    uncompleteTask,
    archiveTask,
    unarchiveTask,
    filter,
    setFilter,
    sortBy,
    setSortBy,
    sortOrder,
    setSortOrder,
    getFilteredAndSortedTasks,
    getTaskById,
  } = useTaskStore();

  // 初回読み込み
  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  return {
    // データ
    tasks,
    isLoading,
    filteredTasks: getFilteredAndSortedTasks(),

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
