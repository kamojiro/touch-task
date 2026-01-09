import { useRef, useCallback } from 'react';
import { useTaskStore } from '../store/taskStore';

const DOUBLE_TAP_THRESHOLD = 500; // ミリ秒

/**
 * タッチ操作用のカスタムフック
 */
export function useTouch(taskId: string) {
  const { addTouch, removeLastTouch, getTaskById } = useTaskStore();
  const lastTapTime = useRef<number>(0);

  const task = getTaskById(taskId);

  /**
   * タッチハンドラ
   * 500ms以内の2回目のタップはダブルタップとして扱い、
   * 直前のタッチを取り消す
   */
  const handleTouch = useCallback(async () => {
    const now = Date.now();
    const timeSinceLastTap = now - lastTapTime.current;

    if (timeSinceLastTap < DOUBLE_TAP_THRESHOLD && timeSinceLastTap > 0) {
      // ダブルタップ: 最後のタッチを取り消し
      await removeLastTouch(taskId);
      lastTapTime.current = 0; // リセット
    } else {
      // シングルタップ: タッチを追加
      await addTouch(taskId);
      lastTapTime.current = now;
    }
  }, [taskId, addTouch, removeLastTouch]);

  return {
    touchCount: task?.touches.length || 0,
    touches: task?.touches || [],
    handleTouch,
  };
}
