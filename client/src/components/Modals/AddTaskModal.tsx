import React, { useState } from 'react';
import {
  TextField,
  Button,
  Box,
  Typography,
} from '@mui/material';
import { BaseModal } from './BaseModal';

interface AddTaskModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (title: string, description?: string) => void;
}

export const AddTaskModal: React.FC<AddTaskModalProps> = ({
  open,
  onClose,
  onSave,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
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

  const handleSave = () => {
    if (validateForm()) {
      onSave(title.trim(), description.trim() || undefined);
      setTitle('');
      setDescription('');
      setErrors({});
    }
  };

  const handleClose = () => {
    setTitle('');
    setDescription('');
    setErrors({});
    onClose();
  };

  return (
    <BaseModal
      open={open}
      onClose={handleClose}
      title="Add New Task"
      actions={
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button onClick={handleClose} variant="outlined">
            Cancel
          </Button>
          <Button 
            onClick={handleSave} 
            variant="contained"
            disabled={!title.trim()}
          >
            Save Task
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
            placeholder="What do you need to do?"
            variant="outlined"
            autoFocus
            error={!!errors.title}
            helperText={errors.title}
          />
        </Box>

        {/* Description Field */}
        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
            Description (Optional)
          </Typography>
          <TextField
            fullWidth
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add any extra details..."
            variant="outlined"
            multiline
            rows={4}
            error={!!errors.description}
            helperText={errors.description}
          />
        </Box>
      </Box>
    </BaseModal>
  );
};