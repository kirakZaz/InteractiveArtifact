import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { AnimatePresence, motion } from 'framer-motion';
import { weekTransitionQuotes } from '../../content/endings';

type WeekTransitionProps = {
  readonly weekNumber: number;
  readonly isVisible: boolean;
  readonly onComplete: () => void;
};

const prefersReducedMotion =
  typeof window !== 'undefined'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;

const WeekTransition = ({ weekNumber, isVisible, onComplete }: WeekTransitionProps) => {
  const quoteIndex = Math.min(weekNumber - 1, weekTransitionQuotes.length - 1);
  const quote = weekTransitionQuotes[quoteIndex] ?? 'Keep shipping.';

  React.useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(onComplete, prefersReducedMotion ? 500 : 2000);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [isVisible, onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.1 : 0.5 }}
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 10,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Box
            sx={{
              bgcolor: 'background.default',
              width: '100%',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 2,
            }}
          >
            <Typography
              variant="h3"
              sx={{ fontWeight: 700, color: 'text.primary' }}
              aria-live="polite"
            >
              Week {weekNumber}
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: 'text.secondary', fontStyle: 'italic', maxWidth: 400, textAlign: 'center' }}
            >
              &ldquo;{quote}&rdquo;
            </Typography>
          </Box>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default React.memo(WeekTransition);
