import { useState } from 'react';
import {
  Button,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  MenuItem,
  TextField,
} from '@mui/material';
import { createExchange$ } from '@services';

const EXCHANGE_TYPES = ['direct', 'fanout', 'topic', 'headers'];

interface CreateExchangeDialogProps {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
}

export const CreateExchangeDialog = ({ open, onClose, onCreated }: CreateExchangeDialogProps) => {
  const initialForm = { name: '', type: 'direct', durable: true, autoDelete: false, internal: false };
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
    createExchange$(form.name.trim(), { type: form.type, durable: form.durable, auto_delete: form.autoDelete, internal: form.internal, arguments: {} }).subscribe({
      next: () => {
        setSubmitting(false);
        handleClose();
        onCreated();
      },
      error: (err: unknown) => {
        const message = err instanceof Error ? err.message : 'Failed to create exchange';
        setError(message);
        setSubmitting(false);
      },
    });
  }

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle>Create Exchange</DialogTitle>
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
        <TextField
          label="Type"
          value={form.type}
          onChange={(e) => setField('type', e.target.value)}
          select
          fullWidth
        >
          {EXCHANGE_TYPES.map((t) => (
            <MenuItem key={t} value={t}>{t}</MenuItem>
          ))}
        </TextField>
        <FormControlLabel
          control={<Checkbox checked={form.durable} onChange={(e) => setField('durable', e.target.checked)} />}
          label="Durable"
        />
        <FormControlLabel
          control={<Checkbox checked={form.autoDelete} onChange={(e) => setField('autoDelete', e.target.checked)} />}
          label="Auto-delete"
        />
        <FormControlLabel
          control={<Checkbox checked={form.internal} onChange={(e) => setField('internal', e.target.checked)} />}
          label="Internal"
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
