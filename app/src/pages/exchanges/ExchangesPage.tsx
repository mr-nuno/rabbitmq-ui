import { useState, useMemo } from 'react';
import { Box, Button, FormControlLabel, Switch, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RefreshIcon from '@mui/icons-material/Refresh';
import { useExchanges } from '@hooks';
import { LoadingOverlay, ErrorAlert, AnimatedPage } from '@components/shared';
import { ExchangeTable } from './ExchangeTable';
import { CreateExchangeDrawer } from './CreateExchangeDrawer';

export const ExchangesPage = () => {
  const { exchanges, loading, error, refresh } = useExchanges();
  const [createOpen, setCreateOpen] = useState(false);
  const [showBuiltIn, setShowBuiltIn] = useState(false);

  const filteredExchanges = useMemo(() => {
    if (!exchanges) return [];
    if (showBuiltIn) return exchanges;
    return exchanges.filter((ex) => !ex.name.startsWith('amq.') && ex.name !== '');
  }, [exchanges, showBuiltIn]);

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
            Exchanges
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage message routing and exchanges
          </Typography>
        </Box>
        <Box display="flex" gap={2} alignItems="center">
          <FormControlLabel
            control={<Switch checked={showBuiltIn} onChange={(e) => setShowBuiltIn(e.target.checked)} size="small" />}
            label={<Typography variant="body2" color="text.secondary" fontWeight={500}>Show Built-in</Typography>}
          />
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
      {!loading && !error && filteredExchanges && <ExchangeTable exchanges={filteredExchanges} onRefresh={refresh} />}

      <CreateExchangeDrawer
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onCreated={() => refresh()}
      />
    </Box>
    </AnimatedPage>
  );
}
