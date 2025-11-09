import React, { useState, useEffect } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline, Box } from '@mui/material';
import { theme } from './styles/theme';
import { GlobalStyles } from './styles/GlobalStyles';
import { MainLayout } from './components/Layout/MainLayout';
import { AddTaskModal } from './components/Modals/AddTaskModal';
import { EditTaskModal } from './components/Modals/EditTaskModal';
import { DeleteTaskModal } from './components/Modals/DeleteTaskModal';
import { Todo } from './types/todo';
import { todoApi } from './services/api';

function App() {
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Todo | null>(null);
  const [tasks, setTasks] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');

  // Fetch todos on component mount
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      setError(null);
      const todos = await todoApi.fetchTodos();
      setTasks(todos);
    } catch (err) {
      setError('Failed to fetch todos');
      console.error('Error fetching todos:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async (title: string, description?: string) => {
    try {
      const newTask = await todoApi.createTodo({ title, description });
      setTasks(prev => [newTask, ...prev]);
      setAddModalOpen(false);
    } catch (err) {
      setError('Failed to create todo');
      console.error('Error creating todo:', err);
    }
  };

  const handleEditTask = async (title: string, description?: string, completed?: boolean) => {
    if (!selectedTask) return;

    try {
      const updateData: any = { title, description };
      if (completed !== undefined) {
        updateData.done = completed;
      }

      const updatedTask = await todoApi.updateTodo(selectedTask._id, updateData);
      setTasks(prev => prev.map(task =>
        task._id === selectedTask._id ? updatedTask : task
      ));
      setEditModalOpen(false);
      setSelectedTask(null);
    } catch (err) {
      setError('Failed to update todo');
      console.error('Error updating todo:', err);
    }
  };

  const handleDeleteTask = async () => {
    if (!selectedTask) return;

    try {
      await todoApi.deleteTodo(selectedTask._id);
      setTasks(prev => prev.filter(task => task._id !== selectedTask._id));
      setDeleteModalOpen(false);
      setSelectedTask(null);
    } catch (err) {
      setError('Failed to delete todo');
      console.error('Error deleting todo:', err);
    }
  };

  const handleToggleTask = async (taskId: string) => {
    try {
      const updatedTask = await todoApi.toggleTodo(taskId);
      setTasks(prev => prev.map(task =>
        task._id === taskId ? updatedTask : task
      ));
    } catch (err) {
      setError('Failed to toggle todo');
      console.error('Error toggling todo:', err);
    }
  };

  const handleEditClick = (task: Todo) => {
    setSelectedTask(task);
    setEditModalOpen(true);
  };

  const handleDeleteClick = (task: Todo) => {
    setSelectedTask(task);
    setDeleteModalOpen(true);
  };

  const handleFilterChange = (newFilter: 'all' | 'pending' | 'completed') => {
    setFilter(newFilter);
  };

  // Filter tasks based on current filter
  const filteredTasks = tasks.filter(task => {
    switch (filter) {
      case 'pending':
        return !task.done;
      case 'completed':
        return task.done;
      default:
        return true;
    }
  });

  if (loading) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <GlobalStyles />
        <Box sx={{
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          Loading...
        </Box>
      </ThemeProvider>
    );
  }

  if (error) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <GlobalStyles />
        <Box sx={{
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 2
        }}>
          <div>{error}</div>
          <button onClick={fetchTodos}>Retry</button>
        </Box>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <GlobalStyles />
      <Box sx={{ height: '100%' }}>
        <MainLayout
          tasks={filteredTasks}
          onAddTask={() => setAddModalOpen(true)}
          onEditTask={handleEditClick}
          onDeleteTask={handleDeleteClick}
          onToggleTask={handleToggleTask}
          onFilterChange={handleFilterChange}
          activeFilter={filter}
        />

        {/* Modals */}
        <AddTaskModal
          open={addModalOpen}
          onClose={() => setAddModalOpen(false)}
          onSave={handleAddTask}
        />

        <EditTaskModal
          open={editModalOpen}
          onClose={() => {
            setEditModalOpen(false);
            setSelectedTask(null);
          }}
          onSave={handleEditTask}
          task={selectedTask}
        />

        <DeleteTaskModal
          open={deleteModalOpen}
          onClose={() => {
            setDeleteModalOpen(false);
            setSelectedTask(null);
          }}
          onConfirm={handleDeleteTask}
          task={selectedTask}
        />
      </Box>
    </ThemeProvider>
  );
}

export default App;