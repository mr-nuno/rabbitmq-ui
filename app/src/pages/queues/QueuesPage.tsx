import { useState } from 'react';
import { Box, Button, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RefreshIcon from '@mui/icons-material/Refresh';
import { useQueues } from '@hooks';
import { LoadingOverlay, ErrorAlert, AnimatedPage } from '@components/shared';
import { QueueTable } from './QueueTable';
import { CreateQueueDrawer } from './CreateQueueDrawer';

export const QueuesPage = () => {
  const { queues, loading, error, refresh } = useQueues();
  const [createOpen, setCreateOpen] = useState(false);

  return (
    <AnimatedPage>
    <Box>
      <Box display="flex" alignItems="center" justifyContent="space-between" mb={4}>
        <Box>
          <Typography
            variant="h4"
            fontWeight={800}
            sx={(theme) => ({
              mb: 0.5,
              background: theme.palette.mode === 'dark'
                ? 'linear-gradient(to right, #ffffff, #a1a1aa)'
                : 'linear-gradient(to right, #111827, #6B7280)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            })}
          >
            Queues
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage and monitor your message queues
          </Typography>
        </Box>
        <Box display="flex" gap={2} alignItems="center">
          <Button startIcon={<RefreshIcon />} onClick={refresh} variant="outlined">
            Refresh
          </Button>
          <Button startIcon={<AddIcon />} onClick={() => setCreateOpen(true)} variant="contained">
            Create Queue
          </Button>
        </Box>
      </Box>

      {loading && <LoadingOverlay />}
      {error && <ErrorAlert message={error} />}
      {!loading && !error && queues && <QueueTable queues={queues} onRefresh={refresh} />}

      <CreateQueueDrawer
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onCreated={() => refresh()}
      />
    </Box>
    </AnimatedPage>
  );
}
