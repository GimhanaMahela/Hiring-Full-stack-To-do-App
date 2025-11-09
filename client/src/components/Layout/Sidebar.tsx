import React from 'react';
import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemText,
  Button,
  Divider,
} from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';

interface SidebarProps {
  onAddTask: () => void;
  onFilterChange?: (filter: 'all' | 'pending' | 'completed') => void;
  activeFilter?: 'all' | 'pending' | 'completed';
}

export const Sidebar: React.FC<SidebarProps> = ({
  onAddTask,
  onFilterChange,
  activeFilter = 'all'
}) => {
  return (
    <Box
      sx={{
        width: 320,
        backgroundColor: 'white',
        borderRight: '1px solid #e0e0e0',
        p: 3,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* App Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h1" sx={{ fontSize: '2rem', fontWeight: 600, mb: 1 }}>
          TODO APP
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Your personal task manager
        </Typography>
      </Box>

      {/* All Tasks Section */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h2" sx={{ fontSize: '1.5rem', fontWeight: 600, mb: 2 }}>
          All Tasks
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          Manage your tasks in one place.
        </Typography>

        {/* Filter List */}
        <List sx={{ p: 0 }}>
          <ListItem
            sx={{
              px: 0,
              py: 1,
              cursor: 'pointer',
              '&:hover': { backgroundColor: 'action.hover' }
            }}
            onClick={() => onFilterChange?.('all')}
          >
            <ListItemText
              primary={
                <Typography
                  variant="body1"
                  sx={{
                    fontWeight: activeFilter === 'all' ? 600 : 400,
                    color: activeFilter === 'all' ? 'primary.main' : 'text.primary'
                  }}
                >
                  All Tasks
                </Typography>
              }
            />
          </ListItem>
          <ListItem
            sx={{
              px: 0,
              py: 1,
              cursor: 'pointer',
              '&:hover': { backgroundColor: 'action.hover' }
            }}
            onClick={() => onFilterChange?.('pending')}
          >
            <ListItemText
              primary={
                <Typography
                  variant="body1"
                  sx={{
                    fontWeight: activeFilter === 'pending' ? 600 : 400,
                    color: activeFilter === 'pending' ? 'primary.main' : 'text.secondary'
                  }}
                >
                  Pending
                </Typography>
              }
            />
          </ListItem>
          <ListItem
            sx={{
              px: 0,
              py: 1,
              cursor: 'pointer',
              '&:hover': { backgroundColor: 'action.hover' }
            }}
            onClick={() => onFilterChange?.('completed')}
          >
            <ListItemText
              primary={
                <Typography
                  variant="body1"
                  sx={{
                    fontWeight: activeFilter === 'completed' ? 600 : 400,
                    color: activeFilter === 'completed' ? 'primary.main' : 'text.secondary'
                  }}
                >
                  Completed
                </Typography>
              }
            />
          </ListItem>
        </List>
      </Box>

      <Divider sx={{ my: 2 }} />

      {/* Add New Task Button */}
      <Button
        startIcon={<AddIcon />}
        onClick={onAddTask}
        sx={{
          justifyContent: 'flex-start',
          px: 0,
          color: 'primary.main',
          fontWeight: 600,
          '&:hover': {
            backgroundColor: 'transparent',
            color: 'primary.dark',
          },
        }}
      >
        Add New Task
      </Button>
    </Box>
  );
};