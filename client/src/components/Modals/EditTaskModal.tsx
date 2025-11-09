import React, { useState, useEffect } from 'react';
import {
  TextField,
  Button,
  Box,
  Typography,
  FormControlLabel,
  Checkbox,
} from '@mui/material';
import { BaseModal } from './BaseModal';
import { Todo } from '../../types/todo';

interface EditTaskModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (title: string, description?: string, completed?: boolean) => void;
  task: Todo | null;
}

export const EditTaskModal: React.FC<EditTaskModalProps> = ({
  open,
  onClose,
  onSave,
  task,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [completed, setCompleted] = useState(false);
  const [errors, setErrors] = useState<{title?: string; description?: string}>({});

  const validateForm = () => {
    const newErrors: {title?: string; description?: string} = {};

    if (!title.trim()) {
      newErrors.title = 'Title is required';
    } else if (title.trim().length < 3) {
      newErrors.title = 'Title must be at least 3 characters';
    } else if (title.trim().length > 100) {
      newErrors.title = 'Title cannot exceed 100 characters';
    }

    if (description && description.length > 500) {
      newErrors.description = 'Description cannot exceed 500 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description || '');
      setCompleted(task.done);
    }
  }, [task]);

  // handleSave is now handled inline in the button onClick

  return (
    <BaseModal
      open={open && !!task}
      onClose={onClose}
      title="Edit Task"
      actions={
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button onClick={onClose} variant="outlined">
            Cancel
          </Button>
          <Button
            onClick={() => {
              if (validateForm()) {
                onSave(title.trim(), description.trim() || undefined, completed);
              }
            }}
            variant="contained"
            disabled={!title.trim()}
          >
            Save Changes
          </Button>
        </Box>
      }
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        {/* Title Field */}
        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
            Title
          </Typography>
          <TextField
            fullWidth
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            variant="outlined"
            autoFocus
            error={!!errors.title}
            helperText={errors.title}
          />
        </Box>

        {/* Description Field */}
        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
            Description
          </Typography>
          <TextField
            fullWidth
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            variant="outlined"
            multiline
            rows={4}
            error={!!errors.description}
            helperText={errors.description}
          />
        </Box>

        {/* Status Field */}
        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
            Status
          </Typography>
          <FormControlLabel
            control={
              <Checkbox
                checked={completed}
                onChange={(e) => setCompleted(e.target.checked)}
                color="primary"
              />
            }
            label="Mark as completed"
          />
        </Box>
      </Box>
    </BaseModal>
  );
};