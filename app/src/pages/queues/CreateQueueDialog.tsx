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
import { createQueue$ } from '@services';

interface CreateQueueDialogProps {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
}

export const CreateQueueDialog = ({ open, onClose, onCreated }: CreateQueueDialogProps) => {
  const initialForm = { name: '', durable: true, autoDelete: false };
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const setField = <K extends keyof typeof initialForm>(field: K, value: typeof initialForm[K]) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleClose = () => {
    setForm(initialForm);
    setError(null);
    onClose();
  }

  const handleSubmit = () => {
    if (!form.name.trim())
    {
      return;
    }
    setSubmitting(true);
    setError(null);
    createQueue$(form.name.trim(), { durable: form.durable, auto_delete: form.autoDelete, arguments: {} }).subscribe({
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
          value={form.name}
          onChange={(e) => setField('name', e.target.value)}
          fullWidth
          autoFocus
          error={!!error}
          helperText={error ?? undefined}
        />
        <FormControlLabel
          control={<Checkbox checked={form.durable} onChange={(e) => setField('durable', e.target.checked)} />}
          label="Durable"
        />
        <FormControlLabel
          control={<Checkbox checked={form.autoDelete} onChange={(e) => setField('autoDelete', e.target.checked)} />}
          label="Auto-delete"
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} disabled={submitting}>Cancel</Button>
        <Button variant="contained" onClick={handleSubmit} disabled={submitting || !form.name.trim()}>
          Create
        </Button>
      </DialogActions>
    </Dialog>
  );
}
