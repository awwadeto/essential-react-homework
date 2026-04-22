import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CheckCircle from '@mui/icons-material/CheckCircle';
import Sync from '@mui/icons-material/Sync';
import type { Lottery } from '../types';

interface Props {
  lottery: Lottery;
  selected?: boolean;
  onSelect?: () => void;
}

function StatusIcon({
  status,
  muted,
}: {
  status: Lottery['status'];
  muted?: boolean;
}) {
  const sx = {
    fontSize: 24,
    flexShrink: 0,
    color: muted ? '#9ca3af' : '#374151',
  } as const;

  if (status === 'running') {
    return <Sync sx={sx} aria-label="Running" />;
  }

  return <CheckCircle sx={sx} aria-label="Finished" />;
}

export default function LotteryCard({
  lottery,
  selected = false,
  onSelect,
}: Props) {
  const { name, prize, id, status } = lottery;
  const isFinished = status === 'finished';
  const selectable = !isFinished;
  const showSelected = selected && selectable;

  return (
    <Box
      component={selectable ? 'button' : 'div'}
      type={selectable ? 'button' : undefined}
      onClick={selectable ? onSelect : undefined}
      sx={{
        bgcolor: isFinished ? '#f9fafb' : '#ffffff',
        border: showSelected
          ? '2px solid #93c5fd'
          : '1px solid #e5e7eb',
        borderRadius: 2,
        p: 2.5,
        maxWidth: '100%',
        width: '100%',
        textAlign: 'left',
        cursor: selectable ? 'pointer' : 'default',
        opacity: isFinished ? 0.72 : 1,
        filter: isFinished ? 'grayscale(0.35)' : 'none',
        transition: 'border-color 120ms ease, opacity 120ms ease, filter 120ms ease',
        ...(selectable && {
          font: 'inherit',
          color: 'inherit',
          '&:focus-visible': {
            outline: '2px solid #2563eb',
            outlineOffset: 2,
          },
        }),
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: 1.5,
        }}
      >
        <Box
          sx={{
            flex: 1,
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: 0.75,
          }}
        >
          <Typography
            component="div"
            sx={{
              fontWeight: 700,
              fontSize: '1.25rem',
              lineHeight: 1.3,
              color: isFinished ? '#9ca3af' : '#111827',
            }}
          >
            {name}
          </Typography>
          <Typography
            component="div"
            sx={{
              fontWeight: 400,
              fontSize: '1rem',
              lineHeight: 1.4,
              color: isFinished ? '#9ca3af' : '#374151',
            }}
          >
            {prize}
          </Typography>
          <Typography
            component="div"
            sx={{
              fontSize: '0.875rem',
              lineHeight: 1.4,
              color: isFinished ? '#9ca3af' : '#4b5563',
              fontFamily:
                'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
              wordBreak: 'break-all',
            }}
          >
            {id}
          </Typography>
        </Box>
        <StatusIcon status={status} muted={isFinished} />
      </Box>
    </Box>
  );
}
