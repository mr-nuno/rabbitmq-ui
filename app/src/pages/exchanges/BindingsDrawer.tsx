import { useState } from 'react';
import {
  Box,
  Button,
  Drawer,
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
  IconButton,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { createBinding$ } from '@services';
import { useBindings, useQueues } from '@hooks';
import { LoadingOverlay, ErrorAlert } from '@components/shared';
import { toast } from 'sonner';

interface BindingsDrawerProps {
  open: boolean;
  exchange: string;
  onClose: () => void;
}

export const BindingsDrawer = ({ open, exchange, onClose }: BindingsDrawerProps) => {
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
        toast.success(`Binding added successfully for ${form.queue.trim()}`);
        setForm(initialForm);
        setSubmitting(false);
        refresh();
      },
      error: (err: unknown) => {
        const message = err instanceof Error ? err.message : 'Failed to add binding';
        toast.error(message);
        setSubmitting(false);
      },
    });
  }

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ width: { xs: '100vw', sm: 600, md: 700 }, display: 'flex', flexDirection: 'column', height: '100%' }}>
        <Box sx={{ p: 3, pb: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="h6" fontWeight={700}>
            Bindings — {exchange}
          </Typography>
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>
        <Divider />
        <Box sx={{ p: 3, flexGrow: 1, overflowY: 'auto' }}>
          {loading && <LoadingOverlay />}
          {error && <ErrorAlert message={error} />}
          {!loading && !error && bindings && (
            <TableContainer sx={{ mb: 4, border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: 2 }}>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Destination</TableCell>
                    <TableCell>Type</TableCell>
                    <TableCell>Routing Key</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {bindings.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={3} align="center" sx={{ py: 3, color: 'text.secondary' }}>
                        No bindings found
                      </TableCell>
                    </TableRow>
                  )}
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

          <Typography variant="subtitle2" gutterBottom fontWeight={600} mb={2}>
            Add Binding
          </Typography>
          <Box display="flex" gap={2} alignItems="flex-start" flexWrap="wrap">
            <TextField
              label="Queue"
              value={form.queue}
              onChange={(e) => setField('queue', e.target.value)}
              size="small"
              select
              sx={{ minWidth: 200, flex: 1 }}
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
              sx={{ flex: 1 }}
            />
            <Button
              variant="contained"
              onClick={handleCreate}
              disabled={submitting || !form.queue.trim()}
              sx={{ py: 1 }}
            >
              Bind
            </Button>
          </Box>
        </Box>
        <Divider />
        <Box sx={{ p: 3, display: 'flex', gap: 2, justifyContent: 'flex-end', bgcolor: 'background.default' }}>
          <Button onClick={onClose}>Close</Button>
        </Box>
      </Box>
    </Drawer>
  );
}
