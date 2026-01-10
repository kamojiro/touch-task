import { TaskCard } from './TaskCard';
import type { Task } from '@/types';

interface TaskListProps {
  tasks: Task[];
}

export function TaskList({ tasks }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="text-6xl mb-4">📝</div>
        <h3 className="text-lg font-semibold mb-2">タスクがありません</h3>
        <p className="text-sm text-muted-foreground">
          「+ 新規タスク」ボタンから新しいタスクを作成しましょう
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
}
