import { useState } from 'react';
import {
  Box,
  Button,
  Checkbox,
  Drawer,
  FormControlLabel,
  MenuItem,
  TextField,
  Typography,
  IconButton,
  Divider,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { createExchange$ } from '@services';
import { toast } from 'sonner';

const EXCHANGE_TYPES = ['direct', 'fanout', 'topic', 'headers'];

interface CreateExchangeDrawerProps {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
}

export const CreateExchangeDrawer = ({ open, onClose, onCreated }: CreateExchangeDrawerProps) => {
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
    if (!form.name.trim()) return;
    setSubmitting(true);
    setError(null);
    createExchange$(form.name.trim(), { type: form.type, durable: form.durable, auto_delete: form.autoDelete, internal: form.internal, arguments: {} }).subscribe({
      next: () => {
        setSubmitting(false);
        toast.success(`Exchange "${form.name.trim()}" created successfully`);
        handleClose();
        onCreated();
      },
      error: (err: unknown) => {
        const message = err instanceof Error ? err.message : 'Failed to create exchange';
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
            Create Exchange
          </Typography>
          <IconButton onClick={handleClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>
        <Divider />
        <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 3, flexGrow: 1, overflowY: 'auto' }}>
          <TextField
            label="Name"
            value={form.name}
            onChange={(e) => setField('name', e.target.value)}
            fullWidth
            autoFocus
            error={!!error}
            helperText={error ?? ' '}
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
          <Box>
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
          </Box>
        </Box>
        <Divider />
        <Box sx={{ p: 3, display: 'flex', gap: 2, justifyContent: 'flex-end', bgcolor: 'background.default' }}>
          <Button onClick={handleClose} disabled={submitting}>Cancel</Button>
          <Button variant="contained" onClick={handleSubmit} disabled={submitting || !form.name.trim()}>
            Create Exchange
          </Button>
        </Box>
      </Box>
    </Drawer>
  );
}
