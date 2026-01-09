export type Priority = 'low' | 'medium' | 'high';

export type Touch = {
  id: string; // UUID
  timestamp: Date; // タッチ日時
  // Phase 2で追加予定
  // note?: string;       // メモ
  // duration?: number;   // 作業時間（分）
};

export type Task = {
  id: string; // UUID
  title: string; // 必須
  description?: string; // オプション
  dueDate?: Date; // オプション
  priority?: Priority; // オプション
  tags: string[]; // オプション（複数タグ可）
  touches: Touch[]; // タッチ履歴
  completed: boolean; // 完了フラグ
  archived: boolean; // アーカイブフラグ
  createdAt: Date; // 作成日時
  updatedAt: Date; // 更新日時
};

// タスク作成時の入力型
export type CreateTaskInput = Pick<Task, 'title'> &
  Partial<Pick<Task, 'description' | 'dueDate' | 'priority' | 'tags'>>;

// タスク更新時の入力型
export type UpdateTaskInput = Partial<
  Pick<Task, 'title' | 'description' | 'dueDate' | 'priority' | 'tags' | 'completed' | 'archived'>
>;

// ソート順
export type SortBy = 'createdAt' | 'updatedAt' | 'touchCount' | 'priority' | 'dueDate';
export type SortOrder = 'asc' | 'desc';

// フィルタ条件
export type TaskFilter = {
  priority?: Priority;
  tags?: string[];
  completed?: boolean;
  archived?: boolean;
  searchQuery?: string;
};
