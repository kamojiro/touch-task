import { create } from 'zustand';
import { db } from '../lib/db';
import { generateId } from '../lib/utils';
import type {
  Task,
  Touch,
  CreateTaskInput,
  UpdateTaskInput,
  TaskFilter,
  SortBy,
  SortOrder,
} from '../types';

interface TaskStore {
  tasks: Task[];
  filter: TaskFilter;
  sortBy: SortBy;
  sortOrder: SortOrder;
  isLoading: boolean;

  // データ読み込み
  loadTasks: () => Promise<void>;

  // タスク作成
  createTask: (input: CreateTaskInput) => Promise<Task>;

  // タスク更新
  updateTask: (id: string, input: UpdateTaskInput) => Promise<void>;

  // タスク削除
  deleteTask: (id: string) => Promise<void>;

  // タッチ操作
  addTouch: (taskId: string) => Promise<void>;
  removeLastTouch: (taskId: string) => Promise<void>;

  // タスク完了
  completeTask: (id: string) => Promise<void>;
  uncompleteTask: (id: string) => Promise<void>;

  // アーカイブ
  archiveTask: (id: string) => Promise<void>;
  unarchiveTask: (id: string) => Promise<void>;

  // フィルタ・ソート
  setFilter: (filter: Partial<TaskFilter>) => void;
  setSortBy: (sortBy: SortBy) => void;
  setSortOrder: (sortOrder: SortOrder) => void;

  // ゲッター
  getFilteredAndSortedTasks: () => Task[];
  getTaskById: (id: string) => Task | undefined;
}

export const useTaskStore = create<TaskStore>((set, get) => ({
  tasks: [],
  filter: {},
  sortBy: 'createdAt',
  sortOrder: 'desc',
  isLoading: false,

  // データ読み込み
  loadTasks: async () => {
    set({ isLoading: true });
    try {
      const tasks = await db.tasks.toArray();
      set({ tasks, isLoading: false });
    } catch (error) {
      console.error('Failed to load tasks:', error);
      set({ isLoading: false });
      throw error;
    }
  },

  // タスク作成
  createTask: async (input) => {
    const now = new Date();
    const newTask: Task = {
      id: generateId(),
      title: input.title,
      description: input.description,
      dueDate: input.dueDate,
      priority: input.priority,
      tags: input.tags || [],
      touches: [],
      completed: false,
      archived: false,
      createdAt: now,
      updatedAt: now,
    };

    await db.tasks.add(newTask);
    set((state) => ({ tasks: [...state.tasks, newTask] }));
    return newTask;
  },

  // タスク更新
  updateTask: async (id, input) => {
    const updatedTask = {
      ...input,
      updatedAt: new Date(),
    };

    await db.tasks.update(id, updatedTask);
    set((state) => ({
      tasks: state.tasks.map((task) => (task.id === id ? { ...task, ...updatedTask } : task)),
    }));
  },

  // タスク削除
  deleteTask: async (id) => {
    await db.tasks.delete(id);
    set((state) => ({
      tasks: state.tasks.filter((task) => task.id !== id),
    }));
  },

  // タッチ追加
  addTouch: async (taskId) => {
    const task = get().tasks.find((t) => t.id === taskId);
    if (!task) return;

    const newTouch: Touch = {
      id: generateId(),
      timestamp: new Date(),
    };

    const updatedTouches = [...task.touches, newTouch];
    await db.tasks.update(taskId, {
      touches: updatedTouches,
      updatedAt: new Date(),
    });

    set((state) => ({
      tasks: state.tasks.map((t) =>
        t.id === taskId ? { ...t, touches: updatedTouches, updatedAt: new Date() } : t
      ),
    }));
  },

  // 最後のタッチを削除（ダブルタップでの取り消し）
  removeLastTouch: async (taskId) => {
    const task = get().tasks.find((t) => t.id === taskId);
    if (!task || task.touches.length === 0) return;

    const updatedTouches = task.touches.slice(0, -1);
    await db.tasks.update(taskId, {
      touches: updatedTouches,
      updatedAt: new Date(),
    });

    set((state) => ({
      tasks: state.tasks.map((t) =>
        t.id === taskId ? { ...t, touches: updatedTouches, updatedAt: new Date() } : t
      ),
    }));
  },

  // タスク完了
  completeTask: async (id) => {
    await db.tasks.update(id, {
      completed: true,
      archived: true,
      updatedAt: new Date(),
    });

    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === id ? { ...task, completed: true, archived: true, updatedAt: new Date() } : task
      ),
    }));
  },

  // タスク未完了に戻す
  uncompleteTask: async (id) => {
    await db.tasks.update(id, {
      completed: false,
      updatedAt: new Date(),
    });

    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === id ? { ...task, completed: false, updatedAt: new Date() } : task
      ),
    }));
  },

  // アーカイブ
  archiveTask: async (id) => {
    await db.tasks.update(id, {
      archived: true,
      updatedAt: new Date(),
    });

    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === id ? { ...task, archived: true, updatedAt: new Date() } : task
      ),
    }));
  },

  // アーカイブ解除
  unarchiveTask: async (id) => {
    await db.tasks.update(id, {
      archived: false,
      updatedAt: new Date(),
    });

    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === id ? { ...task, archived: false, updatedAt: new Date() } : task
      ),
    }));
  },

  // フィルタ設定
  setFilter: (filter) => {
    set((state) => ({
      filter: { ...state.filter, ...filter },
    }));
  },

  // ソート設定
  setSortBy: (sortBy) => {
    set({ sortBy });
  },

  setSortOrder: (sortOrder) => {
    set({ sortOrder });
  },

  // フィルタ・ソート済みのタスクを取得
  getFilteredAndSortedTasks: () => {
    const { tasks, filter, sortBy, sortOrder } = get();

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
  },

  // IDでタスクを取得
  getTaskById: (id) => {
    return get().tasks.find((task) => task.id === id);
  },
}));
