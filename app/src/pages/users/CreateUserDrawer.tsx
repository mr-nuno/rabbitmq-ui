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
import { createUser$ } from '@services';
import { toast } from 'sonner';

interface CreateUserDrawerProps {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
}

const TAG_OPTIONS = ['administrator', 'monitoring', 'policymaker', 'management', 'impersonator'];

export const CreateUserDrawer = ({ open, onClose, onCreated }: CreateUserDrawerProps) => {
  const initialForm = { name: '', password: '', repeatPassword: '', tags: [] as string[] };
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const setField = <K extends keyof typeof initialForm>(field: K, value: typeof initialForm[K]) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const passwordsMatch = !form.repeatPassword || form.password === form.repeatPassword;

  const handleClose = () => {
    setForm(initialForm);
    setError(null);
    onClose();
  }

  const handleSubmit = () => {
    if (!form.name.trim() || !form.password || form.password !== form.repeatPassword)
    {
      return;
    }
    setSubmitting(true);
    setError(null);
    createUser$(form.name.trim(), { password: form.password, tags: form.tags.join(' ') }).subscribe({
      next: () => {
        setSubmitting(false);
        toast.success(`User "${form.name.trim()}" created successfully`);
        handleClose();
        onCreated();
      },
      error: (err: unknown) => {
        const message = err instanceof Error ? err.message : 'Failed to create user';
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
            Create User
          </Typography>
          <IconButton onClick={handleClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>
        <Divider />
        <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 3, flexGrow: 1, overflowY: 'auto' }}>
          <TextField
            label="Username"
            value={form.name}
            onChange={(e) => setField('name', e.target.value)}
            fullWidth
            autoFocus
            error={!!error}
            helperText={error ?? ' '}
          />
          <TextField
            label="Password"
            type="password"
            value={form.password}
            onChange={(e) => setField('password', e.target.value)}
            fullWidth
            helperText=" "
          />
          <TextField
            label="Repeat Password"
            type="password"
            value={form.repeatPassword}
            onChange={(e) => setField('repeatPassword', e.target.value)}
            fullWidth
            error={!passwordsMatch}
            helperText={!passwordsMatch ? 'Passwords do not match' : ' '}
          />
          <FormControl fullWidth>
            <InputLabel>Tags</InputLabel>
            <Select
              multiple
              value={form.tags}
              onChange={(e) => setField('tags', typeof e.target.value === 'string' ? e.target.value.split(',') : e.target.value)}
              label="Tags"
              renderValue={(selected) => selected.join(', ')}
            >
              {TAG_OPTIONS.map((tag) => (
                <MenuItem key={tag} value={tag}>{tag}</MenuItem>
              ))}
            </Select>
            <FormHelperText> </FormHelperText>
          </FormControl>
        </Box>
        <Divider />
        <Box sx={{ p: 3, display: 'flex', gap: 2, justifyContent: 'flex-end', bgcolor: 'background.default' }}>
          <Button onClick={handleClose} disabled={submitting}>Cancel</Button>
          <Button variant="contained" onClick={handleSubmit} disabled={submitting || !form.name.trim() || !form.password || form.password !== form.repeatPassword}>
            Create User
          </Button>
        </Box>
      </Box>
    </Drawer>
  );
}
