import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TaskList } from '@/components/TaskList';
import { TaskDialog } from '@/components/TaskDialog';
import { useTasks } from '@/hooks/useTasks';
import type { CreateTaskInput } from '@/types';

function App() {
  const { filteredTasks, createTask, isLoading } = useTasks();
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleCreateTask = async (input: CreateTaskInput) => {
    await createTask(input);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg text-muted-foreground">読み込み中...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-4xl mx-auto px-4 py-6">
        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold">タッチタスク</h1>
            <Button onClick={() => setDialogOpen(true)} size="default">
              <Plus className="h-4 w-4 mr-2" />
              新規タスク
            </Button>
          </div>
          <p className="text-muted-foreground">
            タスクをタップしてタッチを記録しましょう。ダブルタップで取り消し。
          </p>
        </header>

        {/* Task List */}
        <main>
          <TaskList tasks={filteredTasks} />
        </main>

        {/* Task Dialog */}
        <TaskDialog open={dialogOpen} onOpenChange={setDialogOpen} onSave={handleCreateTask} />
      </div>
    </div>
  );
}

export default App;
