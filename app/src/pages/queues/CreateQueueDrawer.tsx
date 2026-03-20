import { useState } from 'react';
import {
  Box,
  Button,
  Checkbox,
  Drawer,
  FormControlLabel,
  TextField,
  Typography,
  IconButton,
  Divider,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { createQueue$ } from '@/services';
import { toast } from 'sonner';

interface CreateQueueDrawerProps {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
}

export const CreateQueueDrawer = ({ open, onClose, onCreated }: CreateQueueDrawerProps) => {
  const [name, setName] = useState('');
  const [durable, setDurable] = useState(true);
  const [autoDelete, setAutoDelete] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleClose = () => {
    setName('');
    setDurable(true);
    setAutoDelete(false);
    setError(null);
    onClose();
  }

  const handleSubmit = () => {
    if (!name.trim()) return;
    setSubmitting(true);
    setError(null);
    createQueue$(name.trim(), { durable, auto_delete: autoDelete, arguments: {} }).subscribe({
      next: () => {
        setSubmitting(false);
        toast.success(`Queue "${name.trim()}" created successfully`);
        handleClose();
        onCreated();
      },
      error: (err: unknown) => {
        const message = err instanceof Error ? err.message : 'Failed to create queue';
        setError(message);
        toast.error(message);
        setSubmitting(false);
      },
    });
  }

  return (
    <Drawer anchor="right" open={open} onClose={handleClose}>
      <Box sx={{ width: { xs: '100vw', sm: 400 }, display: 'flex', flexDirection: 'column', height: '100%' }}>
        <Box sx={{ p: 3, pb: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="h6" fontWeight={700}>
            Create Queue
          </Typography>
          <IconButton onClick={handleClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>
        <Divider />
        <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 3, flexGrow: 1, overflowY: 'auto' }}>
          <TextField
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            fullWidth
            autoFocus
            error={!!error}
            helperText={error ?? ' '}
          />
          <Box>
            <FormControlLabel
              control={<Checkbox checked={durable} onChange={(e) => setDurable(e.target.checked)} />}
              label="Durable"
            />
            <FormControlLabel
              control={<Checkbox checked={autoDelete} onChange={(e) => setAutoDelete(e.target.checked)} />}
              label="Auto-delete"
            />
          </Box>
        </Box>
        <Divider />
        <Box sx={{ p: 3, display: 'flex', gap: 2, justifyContent: 'flex-end', bgcolor: 'background.default' }}>
          <Button onClick={handleClose} disabled={submitting}>Cancel</Button>
          <Button variant="contained" onClick={handleSubmit} disabled={submitting || !name.trim()}>
            Create Queue
          </Button>
        </Box>
      </Box>
    </Drawer>
  );
}
