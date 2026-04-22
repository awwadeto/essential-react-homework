import { useState } from 'react';
import Snackbar from '@mui/material/Snackbar';
import { createLottery } from '../api/createLottery';
import FAButton from '../components/FAButton';
import AddLottaryModal from '../components/AddLottaryModal';

function App() {
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [addLotteryLoading, setAddLotteryLoading] = useState(false);
  const [addLotteryError, setAddLotteryError] = useState<string | undefined>();
  const [successSnackbarOpen, setSuccessSnackbarOpen] = useState(false);

  return (
    <>
      <FAButton
        onClick={() => {
          setAddLotteryError(undefined);
          setAddModalOpen(true);
        }}
      />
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
            setSuccessSnackbarOpen(true);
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
      <Snackbar
        open={successSnackbarOpen}
        autoHideDuration={6000}
        onClose={(_, reason) => {
          if (reason === 'clickaway') return;
          setSuccessSnackbarOpen(false);
        }}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        message="New lottery created"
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
