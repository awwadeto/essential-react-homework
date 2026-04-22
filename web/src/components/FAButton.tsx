import Fab from '@mui/material/Fab';

type FAButtonProps = {
  onClick?: () => void;
};

export default function FAButton({ onClick }: FAButtonProps) {
  return (
    <Fab
      variant="extended"
      color="primary"
      aria-label="Add lottery"
      onClick={onClick}
      sx={{
        position: 'fixed',
        right: 24,
        bottom: 24,
        width: 'fit-content',
        minWidth: 'unset',
      }}
    >
      + ADD LOTTERY
    </Fab>
  );
}
