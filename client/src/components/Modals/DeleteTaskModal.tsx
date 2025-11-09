import React from 'react';
import {
  Button,
  Box,
  Typography,
} from '@mui/material';
import { BaseModal } from './BaseModal';

import { Todo } from '../../types/todo';

interface DeleteTaskModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  task: Todo | null;
}

export const DeleteTaskModal: React.FC<DeleteTaskModalProps> = ({
  open,
  onClose,
  onConfirm,
  task,
}) => {
  return (
    <BaseModal
      open={open && !!task}
      onClose={onClose}
      title="Delete Task"
      actions={
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button onClick={onClose} variant="outlined">
            Cancel
          </Button>
          <Button 
            onClick={onConfirm} 
            variant="contained"
            color="error"
          >
            Delete
          </Button>
        </Box>
      }
    >
      <Typography variant="body1">
        Do you really want to delete the task '{task?.title}'? This action cannot be undone.
      </Typography>
    </BaseModal>
  );
};