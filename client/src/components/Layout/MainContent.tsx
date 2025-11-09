import React from 'react';
import { Box, Typography, Divider } from '@mui/material';
import { TaskList } from '../TaskList/TaskList';
import { Todo } from '../../types/todo';

interface MainContentProps {
  tasks: Todo[];
  onEditTask: (task: Todo) => void;
  onDeleteTask: (task: Todo) => void;
  onToggleTask: (taskId: string) => void;
}

export const MainContent: React.FC<MainContentProps> = ({
  tasks,
  onEditTask,
  onDeleteTask,
  onToggleTask,
}) => {
  return (
    <Box sx={{ flex: 1, p: 4 }}>
      {/* Content Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h2" sx={{ fontSize: '1.5rem', fontWeight: 600, mb: 1 }}>
          Task
        </Typography>
        <Divider sx={{ mb: 3 }} />
      </Box>

      {/* Task List */}
      <TaskList
        tasks={tasks}
        onEditTask={onEditTask}
        onDeleteTask={onDeleteTask}
        onToggleTask={onToggleTask}
      />
    </Box>
  );
};