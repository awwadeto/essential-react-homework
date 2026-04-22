import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import UnderlineField from './UnderlineField';

const validationSchema = Yup.object({
  name: Yup.string()
    .required('name is required')
    .min(4, 'name must be at least 4 characters'),
  prize: Yup.string()
    .required('prize is required')
    .min(4, 'prize must be at least 4 characters'),
});

export type LotteryFormValues = {
  name: string;
  prize: string;
};

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (values: LotteryFormValues) => void | Promise<void>;
  loading: boolean;
  error?: string;
}

export default function AddLottaryModal({
  open,
  onClose,
  onSubmit,
  loading,
  error,
}: Props) {
  return (
    <Dialog
      open={open}
      onClose={() => {
        if (!loading) onClose();
      }}
      maxWidth="xs"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            bgcolor: '#ffffff',
            borderRadius: 1,
          },
        },
      }}
    >
      <DialogContent sx={{ pt: 3, pb: 3, px: 3 }}>
        <Box
          component="h2"
          sx={{
            m: 0,
            mb: 3,
            fontSize: 22,
            fontWeight: 700,
            color: '#000000',
            letterSpacing: '-0.02em',
          }}
        >
          Add a new lottery
        </Box>

        <Formik
          key={open ? 'open' : 'closed'}
          initialValues={{ name: '', prize: '' }}
          validationSchema={validationSchema}
          validateOnMount
          validateOnBlur
          validateOnChange
          onSubmit={async (values) => {
            await onSubmit(values);
          }}
        >
          {({ isValid }) => (
            <Form noValidate>
              <UnderlineField name="name" label="Lottery name" disabled={loading} />
              <UnderlineField name="prize" label="Lottery prize" disabled={loading} />

              {error ? (
                <Box sx={{ mb: 2, fontSize: 14, color: '#a52a2a' }} role="alert">
                  {error}
                </Box>
              ) : null}

              <Button
                type="submit"
                variant="contained"
                disableElevation
                disabled={!isValid || loading}
                sx={{
                  mt: 1,
                  bgcolor: '#e0e0e0',
                  color: '#616161',
                  borderRadius: 1,
                  px: 3,
                  py: 1,
                  fontWeight: 600,
                  letterSpacing: 0.5,
                  textTransform: 'uppercase',
                  boxShadow: 'none',
                  '&:hover': {
                    bgcolor: '#d5d5d5',
                    boxShadow: 'none',
                  },
                  '&.Mui-disabled': {
                    bgcolor: '#e0e0e0',
                    color: '#9e9e9e',
                  },
                }}
              >
                {loading ? (
                  <CircularProgress size={20} sx={{ color: '#616161' }} />
                ) : (
                  'Add'
                )}
              </Button>
            </Form>
          )}
        </Formik>
      </DialogContent>
    </Dialog>
  );
}
