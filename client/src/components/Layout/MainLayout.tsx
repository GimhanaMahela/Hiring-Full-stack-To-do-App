import React from 'react';
import { Box } from '@mui/material';
import { Sidebar } from './Sidebar';
import { MainContent } from './MainContent';
import { Todo } from '../../types/todo';

interface MainLayoutProps {
  tasks: Todo[];
  onAddTask: () => void;
  onEditTask: (task: Todo) => void;
  onDeleteTask: (task: Todo) => void;
  onToggleTask: (taskId: string) => void;
  onFilterChange: (filter: 'all' | 'pending' | 'completed') => void;
  activeFilter: 'all' | 'pending' | 'completed';
}

export const MainLayout: React.FC<MainLayoutProps> = ({
  tasks,
  onAddTask,
  onEditTask,
  onDeleteTask,
  onToggleTask,
  onFilterChange,
  activeFilter,
}) => {
  return (
    <Box sx={{ display: 'flex', height: '100vh', backgroundColor: '#f5f5f5' }}>
      <Sidebar
        onAddTask={onAddTask}
        onFilterChange={onFilterChange}
        activeFilter={activeFilter}
      />
      <MainContent
        tasks={tasks}
        onEditTask={onEditTask}
        onDeleteTask={onDeleteTask}
        onToggleTask={onToggleTask}
      />
    </Box>
  );
};