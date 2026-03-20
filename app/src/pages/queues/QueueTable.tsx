import { useState } from 'react';
import {
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { deleteQueue$ } from '@/services';
import { ConfirmDialog, StatusChip } from '@/components/shared';
import type { Queue } from '@/types';
import { toast } from 'sonner';

interface QueueTableProps {
  queues: Queue[];
  onRefresh: () => void;
}

export const QueueTable = ({ queues, onRefresh }: QueueTableProps) => {
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  const handleConfirmDelete = () => {
    if (!deleteTarget) {
      return;
    }
    deleteQueue$(deleteTarget).subscribe({
      next: () => {
        toast.success(`Queue "${deleteTarget}" deleted successfully`);
        setDeleteTarget(null);
        onRefresh();
      },
      error: (err: unknown) => {
        const message = err instanceof Error ? err.message : 'Failed to delete queue';
        toast.error(message);
        setDeleteTarget(null);
      },
    });
  }

  return (
    <>
      <TableContainer component={Paper}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>State</TableCell>
              <TableCell align="right">Messages</TableCell>
              <TableCell align="right">Ready</TableCell>
              <TableCell align="right">Unacked</TableCell>
              <TableCell align="right">Consumers</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {queues.map((q) => (
              <TableRow key={q.name} hover>
                <TableCell>{q.name}</TableCell>
                <TableCell>
                  <StatusChip status={q.state} />
                </TableCell>
                <TableCell align="right">{q.messages}</TableCell>
                <TableCell align="right">{q.messages_ready}</TableCell>
                <TableCell align="right">{q.messages_unacknowledged}</TableCell>
                <TableCell align="right">{q.consumers}</TableCell>
                <TableCell align="right">
                  <Tooltip title="Delete">
                    <IconButton size="small" color="error" onClick={() => setDeleteTarget(q.name)}>
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Queue"
        message={`Delete queue "${deleteTarget}"? This cannot be undone.`}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </>
  );
}
