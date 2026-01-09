import Dexie, { type EntityTable } from 'dexie';
import type { Task } from '../types';

/**
 * TouchTask用のDexie データベース
 */
class TouchTaskDatabase extends Dexie {
  tasks!: EntityTable<Task, 'id'>;

  constructor() {
    super('TouchTaskDB');

    // データベーススキーマのバージョン管理
    this.version(1).stores({
      // インデックスを指定（検索・ソートに使用）
      tasks: 'id, title, completed, archived, priority, createdAt, updatedAt, dueDate',
    });
  }
}

// シングルトンインスタンスをエクスポート
export const db = new TouchTaskDatabase();

/**
 * データベースを初期化（必要に応じて）
 */
export async function initDatabase() {
  try {
    await db.open();
    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Failed to initialize database:', error);
    throw error;
  }
}

/**
 * データベースをクリア（開発・テスト用）
 */
export async function clearDatabase() {
  await db.tasks.clear();
  console.log('Database cleared');
}
