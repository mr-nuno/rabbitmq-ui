import { useState } from 'react';
import { Box, Button, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RefreshIcon from '@mui/icons-material/Refresh';
import { useQueues } from '@/hooks';
import { LoadingOverlay, ErrorAlert } from '@/components/shared';
import { QueueTable } from './QueueTable';
import { CreateQueueDialog } from './CreateQueueDialog';

export function QueuesPage() {
  const { queues, loading, error, refresh } = useQueues();
  const [createOpen, setCreateOpen] = useState(false);

  return (
    <Box>
      <Box display="flex" alignItems="center" justifyContent="space-between" mb={3}>
        <Typography variant="h5" fontWeight={600}>
          Queues
        </Typography>
        <Box display="flex" gap={1}>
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

      <CreateQueueDialog
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onCreated={() => {
          setCreateOpen(false);
          refresh();
        }}
      />
    </Box>
  );
}
