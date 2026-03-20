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
import { createBinding$ } from '@/services';
import { useBindings, useQueues } from '@/hooks';
import { LoadingOverlay, ErrorAlert } from '@/components/shared';

interface BindingsDialogProps {
  open: boolean;
  exchange: string;
  onClose: () => void;
}

export const BindingsDialog = ({ open, exchange, onClose }: BindingsDialogProps) => {
  const { bindings, loading, error, refresh } = useBindings(exchange);
  const { queues } = useQueues();
  const [queue, setQueue] = useState('');
  const [routingKey, setRoutingKey] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleCreate = () => {
    if (!queue.trim()) {
      return;
    }
    setSubmitting(true);
    createBinding$(exchange, queue.trim(), { routing_key: routingKey, arguments: {} }).subscribe({
      next: () => {
        setQueue('');
        setRoutingKey('');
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
            value={queue}
            onChange={(e) => setQueue(e.target.value)}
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
            value={routingKey}
            onChange={(e) => setRoutingKey(e.target.value)}
            size="small"
          />
          <Button
            variant="contained"
            onClick={handleCreate}
            disabled={submitting || !queue.trim()}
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
