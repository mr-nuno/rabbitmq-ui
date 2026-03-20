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
import { deleteUser$ } from '@/services';
import { ConfirmDialog } from '@/components/shared';
import type { User } from '@/types';
import { toast } from 'sonner';

interface UserTableProps {
  users: User[];
  onRefresh: () => void;
}

export const UserTable = ({ users, onRefresh }: UserTableProps) => {
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  const handleConfirmDelete = () => {
    if (!deleteTarget)
    {
      return;
    }
    deleteUser$(deleteTarget).subscribe({
      next: () => {
        toast.success(`User "${deleteTarget}" deleted successfully`);
        setDeleteTarget(null);
        onRefresh();
      },
      error: (err: unknown) => {
        const message = err instanceof Error ? err.message : 'Failed to delete user';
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
              <TableCell>Username</TableCell>
              <TableCell>Tags</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((u) => (
              <TableRow key={u.name} hover>
                <TableCell>{u.name}</TableCell>
                <TableCell>
                  {u.tags.map((tag) => (
                    <Chip key={tag} label={tag} size="small" sx={{ mr: 0.5 }} />
                  ))}
                </TableCell>
                <TableCell align="right">
                  <Tooltip title="Delete">
                    <IconButton size="small" color="error" onClick={() => setDeleteTarget(u.name)}>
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
        title="Delete User"
        message={`Delete user "${deleteTarget}"? This cannot be undone.`}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </>
  );
}
