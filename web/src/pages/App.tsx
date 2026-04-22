import { useState, useCallback, useEffect } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Fab from '@mui/material/Fab';
import Snackbar from '@mui/material/Snackbar';
import { createLottery } from '../api/createLottery';
import { register } from '../api/register';
import AddLottaryModal from '../components/AddLottaryModal';
import RegisterModal from '../components/RegisterModal';
import LotteryList from '../components/LotteryList';
import { useLotteries } from '../hooks/useLotteries';

function App() {
  const { lotteries, loading, loadLotteries } = useLotteries();
  const [selectedLotteryIds, setSelectedLotteryIds] = useState<Set<string>>(
    () => new Set(),
  );
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [addLotteryLoading, setAddLotteryLoading] = useState(false);
  const [addLotteryError, setAddLotteryError] = useState<string | undefined>();
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
  }>({ open: false, message: '' });
  const [registerModalOpen, setRegisterModalOpen] = useState(false);
  const [registerLoading, setRegisterLoading] = useState(false);
  const [registerError, setRegisterError] = useState<string | undefined>();

  useEffect(() => {
    setSelectedLotteryIds((prev) => {
      const finishedIds = new Set(
        lotteries
          .filter((l) => l.status === 'finished')
          .map((l) => l.id),
      );
      let removed = false;
      const next = new Set<string>();
      for (const id of prev) {
        if (finishedIds.has(id)) removed = true;
        else next.add(id);
      }
      return removed ? next : prev;
    });
  }, [lotteries]);

  const toggleLotterySelection = useCallback(
    (id: string) => {
      const lottery = lotteries.find((l) => l.id === id);
      if (lottery?.status === 'finished') return;

      setSelectedLotteryIds((prev) => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        return next;
      });
    },
    [lotteries],
  );

  const handleRegister = useCallback(() => {
    if (selectedLotteryIds.size === 0) return;
    setRegisterError(undefined);
    setRegisterModalOpen(true);
  }, [selectedLotteryIds.size]);

  return (
    <>
      <LotteryList
        lotteries={lotteries}
        loading={loading}
        selectedIds={selectedLotteryIds}
        onToggleLottery={toggleLotterySelection}
      />
      <Box
        sx={{
          position: 'fixed',
          right: 24,
          bottom: 24,
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          zIndex: (theme) => theme.zIndex.speedDial,
        }}
      >
        <Button
          variant="contained"
          disabled={selectedLotteryIds.size === 0}
          onClick={handleRegister}
          sx={{
            borderRadius: 999,
            px: 3,
            py: 1.25,
            textTransform: 'uppercase',
            fontWeight: 600,
            fontSize: 14,
            letterSpacing: '0.04em',
            bgcolor: '#e5e7eb',
            color: '#374151',
            boxShadow: 'none',
            '&:hover': {
              bgcolor: '#d1d5db',
              boxShadow: 'none',
            },
            '&.Mui-disabled': {
              bgcolor: '#f3f4f6',
              color: '#9ca3af',
            },
          }}
        >
          REGISTER
        </Button>
        <Fab
          variant="extended"
          color="primary"
          aria-label="Add lottery"
          onClick={() => {
            setAddLotteryError(undefined);
            setAddModalOpen(true);
          }}
          sx={{
            width: 'fit-content',
            minWidth: 'unset',
          }}
        >
          + ADD LOTTERY
        </Fab>
      </Box>
      <AddLottaryModal
        open={addModalOpen}
        onClose={() => {
          setAddLotteryError(undefined);
          setAddModalOpen(false);
        }}
        onSubmit={async (values) => {
          setAddLotteryError(undefined);
          setAddLotteryLoading(true);
          try {
            await createLottery(values);
            setAddModalOpen(false);
            setSnackbar({ open: true, message: 'New lottery created' });
            void loadLotteries();
          } catch (e) {
            setAddLotteryError(
              e instanceof Error ? e.message : 'Failed to create lottery',
            );
          } finally {
            setAddLotteryLoading(false);
          }
        }}
        loading={addLotteryLoading}
        error={addLotteryError}
      />
      <RegisterModal
        open={registerModalOpen}
        onClose={() => {
          setRegisterError(undefined);
          setRegisterModalOpen(false);
        }}
        onSubmit={async (values) => {
          setRegisterError(undefined);
          setRegisterLoading(true);
          const lotteryIds = [...selectedLotteryIds];
          try {
            await Promise.all(
              lotteryIds.map((lotteryId) =>
                register({
                  name: values.name.trim(),
                  lotteryId,
                }),
              ),
            );
            setRegisterModalOpen(false);
            setSnackbar({ open: true, message: 'Registered to lotteries' });
            setSelectedLotteryIds(new Set());
          } catch (e) {
            setRegisterError(
              e instanceof Error ? e.message : 'Failed to register',
            );
          } finally {
            setRegisterLoading(false);
          }
        }}
        loading={registerLoading}
        error={registerError}
      />
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={(_, reason) => {
          if (reason === 'clickaway') return;
          setSnackbar((s) => ({ ...s, open: false }));
        }}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        message={snackbar.message}
        sx={{
          mb: 2,
          ml: 2,
          '& .MuiSnackbarContent-root': {
            bgcolor: '#333333',
            color: '#ffffff',
            borderRadius: 1,
            fontSize: 14,
            boxShadow:
              '0px 3px 5px -1px rgba(0,0,0,0.2), 0px 6px 10px 0px rgba(0,0,0,0.14)',
          },
        }}
      />
    </>
  );
}

export default App
