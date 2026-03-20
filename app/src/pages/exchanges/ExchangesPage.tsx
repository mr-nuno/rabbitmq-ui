import { useState } from 'react';
import { Box, Button, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RefreshIcon from '@mui/icons-material/Refresh';
import { useExchanges } from '@/hooks';
import { LoadingOverlay, ErrorAlert } from '@/components/shared';
import { ExchangeTable } from './ExchangeTable';
import { CreateExchangeDialog } from './CreateExchangeDialog';

export function ExchangesPage() {
  const { exchanges, loading, error, refresh } = useExchanges();
  const [createOpen, setCreateOpen] = useState(false);

  return (
    <Box>
      <Box display="flex" alignItems="center" justifyContent="space-between" mb={3}>
        <Typography variant="h5" fontWeight={600}>
          Exchanges
        </Typography>
        <Box display="flex" gap={1}>
          <Button startIcon={<RefreshIcon />} onClick={refresh} variant="outlined">
            Refresh
          </Button>
          <Button startIcon={<AddIcon />} onClick={() => setCreateOpen(true)} variant="contained">
            Create Exchange
          </Button>
        </Box>
      </Box>

      {loading && <LoadingOverlay />}
      {error && <ErrorAlert message={error} />}
      {!loading && !error && exchanges && <ExchangeTable exchanges={exchanges} onRefresh={refresh} />}

      <CreateExchangeDialog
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
