import { useState } from 'react';
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material';
import { createBinding$ } from '@services';
import { useBindings, useQueues } from '@hooks';
import { LoadingOverlay, ErrorAlert } from '@components/shared';

interface BindingsDialogProps {
  open: boolean;
  exchange: string;
  onClose: () => void;
}

export const BindingsDialog = ({ open, exchange, onClose }: BindingsDialogProps) => {
  const { bindings, loading, error, refresh } = useBindings(exchange);
  const { queues } = useQueues();
  const initialForm = { queue: '', routingKey: '' };
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);

  const setField = <K extends keyof typeof initialForm>(field: K, value: typeof initialForm[K]) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleCreate = () => {
    if (!form.queue.trim())
    {
      return;
    }
    setSubmitting(true);
    createBinding$(exchange, form.queue.trim(), { routing_key: form.routingKey, arguments: {} }).subscribe({
      next: () => {
        setForm(initialForm);
        setSubmitting(false);
        refresh();
      },
      error: () => {
        setSubmitting(false);
      },
    });
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>Bindings — {exchange}</DialogTitle>
      <DialogContent>
        {loading && <LoadingOverlay />}
        {error && <ErrorAlert message={error} />}
        {!loading && !error && bindings && (
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Destination</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Routing Key</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {bindings.map((b) => (
                  <TableRow key={`${b.destination}-${b.routing_key}`}>
                    <TableCell>{b.destination}</TableCell>
                    <TableCell>{b.destination_type}</TableCell>
                    <TableCell>{b.routing_key}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}

        <Divider sx={{ my: 3 }} />

        <Typography variant="subtitle2" gutterBottom>
          Add Binding
        </Typography>
        <Box display="flex" gap={2} alignItems="flex-start">
          <TextField
            label="Queue"
            value={form.queue}
            onChange={(e) => setField('queue', e.target.value)}
            size="small"
            select
            sx={{ minWidth: 200 }}
          >
            {(queues ?? []).map((q) => (
              <MenuItem key={q.name} value={q.name}>{q.name}</MenuItem>
            ))}
          </TextField>
          <TextField
            label="Routing Key"
            value={form.routingKey}
            onChange={(e) => setField('routingKey', e.target.value)}
            size="small"
          />
          <Button
            variant="contained"
            onClick={handleCreate}
            disabled={submitting || !form.queue.trim()}
          >
            Bind
          </Button>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}
