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
import { deletePermission$ } from '@/services';
import { ConfirmDialog } from '@/components/shared';
import type { Permission } from '@/types';
import { toast } from 'sonner';

interface PermissionTableProps {
  permissions: Permission[];
  onRefresh: () => void;
}

export const PermissionTable = ({ permissions, onRefresh }: PermissionTableProps) => {
  const [deleteTarget, setDeleteTarget] = useState<Pick<Permission, 'user' | 'vhost'> | null>(null);

  const handleConfirmDelete = () => {
    if (!deleteTarget)
    {
      return;
    }
    deletePermission$(deleteTarget.vhost, deleteTarget.user).subscribe({
      next: () => {
        toast.success(`Permissions for "${deleteTarget.user}" on "${deleteTarget.vhost}" deleted`);
        setDeleteTarget(null);
        onRefresh();
      },
      error: (err: unknown) => {
        const message = err instanceof Error ? err.message : 'Failed to delete permission';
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
              <TableCell>User</TableCell>
              <TableCell>Virtual Host</TableCell>
              <TableCell>Configure</TableCell>
              <TableCell>Write</TableCell>
              <TableCell>Read</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {permissions.map((p) => (
              <TableRow key={`${p.vhost}:${p.user}`} hover>
                <TableCell>{p.user}</TableCell>
                <TableCell>{p.vhost}</TableCell>
                <TableCell sx={{ fontFamily: 'monospace' }}>{p.configure}</TableCell>
                <TableCell sx={{ fontFamily: 'monospace' }}>{p.write}</TableCell>
                <TableCell sx={{ fontFamily: 'monospace' }}>{p.read}</TableCell>
                <TableCell align="right">
                  <Tooltip title="Delete">
                    <IconButton size="small" color="error" onClick={() => setDeleteTarget({ user: p.user, vhost: p.vhost })}>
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
        title="Delete Permission"
        message={`Remove permissions for "${deleteTarget?.user}" on vhost "${deleteTarget?.vhost}"? This cannot be undone.`}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </>
  );
}
