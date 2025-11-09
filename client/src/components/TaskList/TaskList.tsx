import React from 'react';
import { Box } from '@mui/material';
import { TaskItem } from './TaskItem';
import { Todo } from '../../types/todo';

interface TaskListProps {
  tasks: Todo[];
  onEditTask: (task: Todo) => void;
  onDeleteTask: (task: Todo) => void;
  onToggleTask: (taskId: string) => void;
}

export const TaskList: React.FC<TaskListProps> = ({
  tasks,
  onEditTask,
  onDeleteTask,
  onToggleTask,
}) => {
  return (
    <Box sx={{ maxWidth: 800 }}>
      {tasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          onEdit={() => onEditTask(task)}
          onDelete={() => onDeleteTask(task)}
          onToggle={() => onToggleTask(task._id)}
        />
      ))}
    </Box>
  );
};