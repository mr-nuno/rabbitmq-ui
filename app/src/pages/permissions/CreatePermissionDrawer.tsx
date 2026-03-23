import { useState } from 'react';
import {
  Box,
  Button,
  Divider,
  Drawer,
  FormControl,
  FormHelperText,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { createPermission$ } from '@services';
import { useUsers } from '@hooks';
import { toast } from 'sonner';

interface CreatePermissionDrawerProps {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
}

export const CreatePermissionDrawer = ({ open, onClose, onCreated }: CreatePermissionDrawerProps) => {
  const { users } = useUsers();
  const initialForm = { user: '', vhost: '/', configure: '.*', write: '.*', read: '.*' };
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
    if (!form.user.trim() || !form.vhost.trim())
    {
      return;
    }
    setSubmitting(true);
    setError(null);
    createPermission$(form.vhost.trim(), form.user, { configure: form.configure, write: form.write, read: form.read }).subscribe({
      next: () => {
        setSubmitting(false);
        toast.success(`Permissions set for "${form.user}" on "${form.vhost.trim()}"`);
        handleClose();
        onCreated();
      },
      error: (err: unknown) => {
        const message = err instanceof Error ? err.message : 'Failed to set permissions';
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
            Set Permission
          </Typography>
          <IconButton onClick={handleClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>
        <Divider />
        <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 3, flexGrow: 1, overflowY: 'auto' }}>
          <FormControl fullWidth error={!!error} autoFocus>
            <InputLabel>Username</InputLabel>
            <Select value={form.user} onChange={(e) => setField('user', e.target.value)} label="Username">
              {(users ?? []).map((u) => (
                <MenuItem key={u.name} value={u.name}>{u.name}</MenuItem>
              ))}
            </Select>
            <FormHelperText>{error ?? ' '}</FormHelperText>
          </FormControl>
          <TextField
            label="Virtual Host"
            value={form.vhost}
            onChange={(e) => setField('vhost', e.target.value)}
            fullWidth
            helperText=" "
          />
          <TextField
            label="Configure"
            value={form.configure}
            onChange={(e) => setField('configure', e.target.value)}
            fullWidth
            helperText="Regex pattern for configure permissions"
          />
          <TextField
            label="Write"
            value={form.write}
            onChange={(e) => setField('write', e.target.value)}
            fullWidth
            helperText="Regex pattern for write permissions"
          />
          <TextField
            label="Read"
            value={form.read}
            onChange={(e) => setField('read', e.target.value)}
            fullWidth
            helperText="Regex pattern for read permissions"
          />
        </Box>
        <Divider />
        <Box sx={{ p: 3, display: 'flex', gap: 2, justifyContent: 'flex-end', bgcolor: 'background.default' }}>
          <Button onClick={handleClose} disabled={submitting}>Cancel</Button>
          <Button variant="contained" onClick={handleSubmit} disabled={submitting || !form.user || !form.vhost.trim()}>
            Set Permission
          </Button>
        </Box>
      </Box>
    </Drawer>
  );
}
