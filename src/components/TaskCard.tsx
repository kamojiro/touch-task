import { format } from 'date-fns';
import { Calendar, Tag } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn, getTouchCountBgColor, getPriorityColor, getPriorityLabel } from '@/lib/utils';
import { useTouch } from '@/hooks/useTouch';
import type { Task } from '@/types';

interface TaskCardProps {
  task: Task;
}

export function TaskCard({ task }: TaskCardProps) {
  const { touchCount, handleTouch } = useTouch(task.id);

  return (
    <div
      className={cn(
        'rounded-lg border p-4 transition-all duration-200 cursor-pointer hover:shadow-md active:scale-[0.98]',
        getTouchCountBgColor(touchCount)
      )}
      onClick={handleTouch}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-lg mb-1 truncate">{task.title}</h3>

          {task.description && (
            <p className="text-sm text-muted-foreground line-clamp-2 mb-2">{task.description}</p>
          )}

          <div className="flex flex-wrap gap-2 items-center">
            {task.dueDate && (
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Calendar className="h-3 w-3" />
                <span>{format(task.dueDate, 'yyyy/MM/dd')}</span>
              </div>
            )}

            {task.priority && (
              <span className={cn('text-xs font-medium', getPriorityColor(task.priority))}>
                {getPriorityLabel(task.priority)}
              </span>
            )}

            {task.tags.length > 0 && (
              <div className="flex items-center gap-1">
                <Tag className="h-3 w-3 text-muted-foreground" />
                {task.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col items-center gap-1">
          <div className="text-2xl">👆</div>
          <Badge variant={touchCount > 0 ? 'default' : 'secondary'} className="min-w-[2rem]">
            {touchCount}
          </Badge>
        </div>
      </div>
    </div>
  );
}
