import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Tailwind CSSのクラス名をマージする
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * UUID v4を生成する
 */
export function generateId(): string {
  return crypto.randomUUID();
}

/**
 * タッチ回数に応じた背景色を取得
 * 0回: bg-gray-50（薄いグレー）
 * 1-4回: bg-blue-100（薄い青）
 * 5-9回: bg-blue-300（中程度の青）
 * 10回以上: bg-blue-500（濃い青）
 */
export function getTouchCountBgColor(touchCount: number): string {
  if (touchCount === 0) return 'bg-gray-50';
  if (touchCount <= 4) return 'bg-blue-100';
  if (touchCount <= 9) return 'bg-blue-300';
  return 'bg-blue-500 text-white';
}

/**
 * 優先度に応じた色を取得
 */
export function getPriorityColor(priority?: 'low' | 'medium' | 'high'): string {
  switch (priority) {
    case 'high':
      return 'text-red-600';
    case 'medium':
      return 'text-yellow-600';
    case 'low':
      return 'text-green-600';
    default:
      return 'text-gray-500';
  }
}

/**
 * 優先度のラベルを取得
 */
export function getPriorityLabel(priority?: 'low' | 'medium' | 'high'): string {
  switch (priority) {
    case 'high':
      return '高';
    case 'medium':
      return '中';
    case 'low':
      return '低';
    default:
      return '';
  }
}
