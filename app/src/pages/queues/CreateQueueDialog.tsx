import { useState } from 'react';
import {
  Button,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  TextField,
} from '@mui/material';
import { createQueue$ } from '@/services';

interface CreateQueueDialogProps {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
}

export const CreateQueueDialog = ({ open, onClose, onCreated }: CreateQueueDialogProps) => {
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
    if (!name.trim()) {
      return;
    }
    setSubmitting(true);
    setError(null);
    createQueue$(name.trim(), { durable, auto_delete: autoDelete, arguments: {} }).subscribe({
      next: () => {
        setSubmitting(false);
        handleClose();
        onCreated();
      },
      error: (err: unknown) => {
        const message = err instanceof Error ? err.message : 'Failed to create queue';
        setError(message);
        setSubmitting(false);
      },
    });
  }

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle>Create Queue</DialogTitle>
      <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
        <TextField
          label="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          fullWidth
          autoFocus
          error={!!error}
          helperText={error ?? undefined}
        />
        <FormControlLabel
          control={<Checkbox checked={durable} onChange={(e) => setDurable(e.target.checked)} />}
          label="Durable"
        />
        <FormControlLabel
          control={<Checkbox checked={autoDelete} onChange={(e) => setAutoDelete(e.target.checked)} />}
          label="Auto-delete"
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} disabled={submitting}>Cancel</Button>
        <Button variant="contained" onClick={handleSubmit} disabled={submitting || !name.trim()}>
          Create
        </Button>
      </DialogActions>
    </Dialog>
  );
}
