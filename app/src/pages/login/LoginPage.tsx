import { useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Box, Button, Card, CardContent, TextField, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { whoAmI$, useAuthContext } from '@auth';

const initialForm = { username: '', password: '' };

export const LoginPage = () => {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuthContext();
  const navigate = useNavigate();

  const setField = <K extends keyof typeof initialForm>(field: K, value: typeof initialForm[K]) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (!form.username.trim() || !form.password)
    {
      return;
    }
    setSubmitting(true);
    whoAmI$(form.username.trim(), form.password).subscribe({
      next: () => {
        login({ username: form.username.trim(), password: form.password });
        void navigate('/', { replace: true });
      },
      error: () => {
        toast.error('Invalid username or password');
        setSubmitting(false);
      },
    });
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Enter')
    {
      handleSubmit();
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.default',
      }}
    >
      <Card sx={{ width: 380, borderRadius: 3 }}>
        <CardContent sx={{ p: 4, display: 'flex', flexDirection: 'column', gap: 3 }}>
          <Box display="flex" alignItems="center" gap={1.5}>
            <Box
              sx={{
                width: 32,
                height: 32,
                borderRadius: '8px',
                background: 'linear-gradient(135deg, #FF8533 0%, #FF6600 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: 'bold',
                boxShadow: '0 4px 12px rgba(255, 102, 0, 0.3)',
              }}
            >
              R
            </Box>
            <Typography variant="h6" fontWeight={800}>
              RabbitMQ UI
            </Typography>
          </Box>
          <Typography variant="body2" color="text.secondary">
            Sign in with your RabbitMQ management credentials
          </Typography>
          <TextField
            label="Username"
            value={form.username}
            onChange={(e) => setField('username', e.target.value)}
            onKeyDown={handleKeyDown}
            fullWidth
            autoFocus
          />
          <TextField
            label="Password"
            type="password"
            value={form.password}
            onChange={(e) => setField('password', e.target.value)}
            onKeyDown={handleKeyDown}
            fullWidth
          />
          <Button
            variant="contained"
            fullWidth
            onClick={handleSubmit}
            disabled={submitting || !form.username.trim() || !form.password}
            sx={{ borderRadius: 2, py: 1.2 }}
          >
            Sign In
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
};
