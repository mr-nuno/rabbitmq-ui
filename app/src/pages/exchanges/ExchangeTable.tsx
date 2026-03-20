import { useState } from 'react';
import {
  Chip,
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
import LinkIcon from '@mui/icons-material/Link';
import { deleteExchange$ } from '@/services';
import { ConfirmDialog } from '@/components/shared';
import { BindingsDrawer } from './BindingsDrawer';
import type { Exchange } from '@/types';
import { toast } from 'sonner';

interface ExchangeTableProps {
  exchanges: Exchange[];
  onRefresh: () => void;
}

export const ExchangeTable = ({ exchanges, onRefresh }: ExchangeTableProps) => {
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [bindingsTarget, setBindingsTarget] = useState<string | null>(null);

  const handleConfirmDelete = () => {
    if (!deleteTarget) {
      return;
    }
    deleteExchange$(deleteTarget).subscribe({
      next: () => {
        toast.success(`Exchange "${deleteTarget}" deleted successfully`);
        setDeleteTarget(null);
        onRefresh();
      },
      error: (err: unknown) => {
        const message = err instanceof Error ? err.message : 'Failed to delete exchange';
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
              <TableCell>Type</TableCell>
              <TableCell>Durable</TableCell>
              <TableCell>Auto-delete</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {exchanges.map((ex) => (
              <TableRow key={`${ex.vhost}-${ex.name}`} hover>
                <TableCell>{ex.name || '(default)'}</TableCell>
                <TableCell>
                  <Chip label={ex.type} size="small" variant="outlined" />
                </TableCell>
                <TableCell>{ex.durable ? 'Yes' : 'No'}</TableCell>
                <TableCell>{ex.auto_delete ? 'Yes' : 'No'}</TableCell>
                <TableCell align="right">
                  <Tooltip title="Bindings">
                    <IconButton size="small" onClick={() => setBindingsTarget(ex.name)}>
                      <LinkIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Delete">
                    <span>
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => setDeleteTarget(ex.name)}
                        disabled={!ex.name}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </span>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Exchange"
        message={`Delete exchange "${deleteTarget}"? This cannot be undone.`}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      {bindingsTarget !== null && (
        <BindingsDrawer
          open={true}
          exchange={bindingsTarget}
          onClose={() => setBindingsTarget(null)}
        />
      )}
    </>
  );
}
