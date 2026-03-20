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
import { createExchange$ } from '@/services';

const EXCHANGE_TYPES = ['direct', 'fanout', 'topic', 'headers'];

interface CreateExchangeDialogProps {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
}

export const CreateExchangeDialog = ({ open, onClose, onCreated }: CreateExchangeDialogProps) => {
  const [name, setName] = useState('');
  const [type, setType] = useState('direct');
  const [durable, setDurable] = useState(true);
  const [autoDelete, setAutoDelete] = useState(false);
  const [internal, setInternal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleClose = () => {
    setName('');
    setType('direct');
    setDurable(true);
    setAutoDelete(false);
    setInternal(false);
    setError(null);
    onClose();
  }

  const handleSubmit = () => {
    if (!name.trim()) {
      return;
    }
    setSubmitting(true);
    setError(null);
    createExchange$(name.trim(), { type, durable, auto_delete: autoDelete, internal, arguments: {} }).subscribe({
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
          value={name}
          onChange={(e) => setName(e.target.value)}
          fullWidth
          autoFocus
          error={!!error}
          helperText={error ?? undefined}
        />
        <TextField
          label="Type"
          value={type}
          onChange={(e) => setType(e.target.value)}
          select
          fullWidth
        >
          {EXCHANGE_TYPES.map((t) => (
            <MenuItem key={t} value={t}>{t}</MenuItem>
          ))}
        </TextField>
        <FormControlLabel
          control={<Checkbox checked={durable} onChange={(e) => setDurable(e.target.checked)} />}
          label="Durable"
        />
        <FormControlLabel
          control={<Checkbox checked={autoDelete} onChange={(e) => setAutoDelete(e.target.checked)} />}
          label="Auto-delete"
        />
        <FormControlLabel
          control={<Checkbox checked={internal} onChange={(e) => setInternal(e.target.checked)} />}
          label="Internal"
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
