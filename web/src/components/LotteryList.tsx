import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';
import Casino from '@mui/icons-material/Casino';
import SentimentVeryDissatisfied from '@mui/icons-material/SentimentVeryDissatisfied';
import LotteryCard from './LotteryCard';
import type { Lottery } from '../types';

interface Props {
  lotteries: Lottery[];
  loading: boolean;
  selectedIds: ReadonlySet<string>;
  onToggleLottery: (id: string) => void;
}

export default function LotteryList({
  lotteries,
  loading,
  selectedIds,
  onToggleLottery,
}: Props) {
  return (
    <Box
      sx={{
        bgcolor: '#ffffff',
        minHeight: '100vh',
        px: { xs: 2, sm: 3 },
        py: { xs: 3, sm: 4 },
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 1.5,
          mb: 4,
        }}
      >
        <Typography
          component="h1"
          sx={{
            m: 0,
            fontWeight: 600,
            fontSize: { xs: '1.75rem', sm: '2rem' },
            letterSpacing: '-0.02em',
            color: '#000000',
          }}
        >
          Lotteries
        </Typography>
        <Box
          sx={{
            bgcolor: '#000000',
            borderRadius: 1.5,
            width: 44,
            height: 44,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
          aria-hidden
        >
          <Casino sx={{ color: '#ffffff', fontSize: 28 }} />
        </Box>
      </Box>

      {loading ? (
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            py: 12,
            minHeight: 280,
          }}
        >
          <CircularProgress />
        </Box>
      ) : lotteries.length === 0 ? (
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 2,
            py: 12,
            minHeight: 280,
          }}
        >
          <SentimentVeryDissatisfied
            sx={{
              fontSize: 72,
              color: '#111827',
            }}
            aria-hidden
          />
          <Typography
            sx={{
              m: 0,
              fontSize: '1rem',
              fontWeight: 400,
              color: '#000000',
              textAlign: 'center',
            }}
          >
            There are no lotteries currently
          </Typography>
        </Box>
      ) : (
        <Box
          sx={{
            display: 'grid',
            gap: 2,
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(3, 1fr)',
            },
            maxWidth: 1200,
            mx: 'auto',
          }}
        >
          {lotteries.map((lottery) => (
            <LotteryCard
              key={lottery.id}
              lottery={lottery}
              selected={selectedIds.has(lottery.id)}
              onSelect={() => onToggleLottery(lottery.id)}
            />
          ))}
        </Box>
      )}
    </Box>
  );
}
