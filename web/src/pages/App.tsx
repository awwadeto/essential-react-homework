import { useState } from 'react';
import Snackbar from '@mui/material/Snackbar';
import FAButton from '../components/FAButton';
import AddLottaryModal from '../components/AddLottaryModal';

function App() {
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [successSnackbarOpen, setSuccessSnackbarOpen] = useState(false);

  return (
    <>
      <FAButton onClick={() => setAddModalOpen(true)} />
      <AddLottaryModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onSubmit={() => {
          setAddModalOpen(false);
          setSuccessSnackbarOpen(true);
        }}
        loading={false}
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
