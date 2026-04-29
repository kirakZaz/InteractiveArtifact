import React from 'react';
import Box from '@mui/material/Box';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { motion, AnimatePresence } from 'framer-motion';
import Scene from '../components/layout/Scene';
import { corporateTheme, unredactedTheme } from '../theme/theme';
import { useGameStateContext } from '../hooks/useGameState';
import { computeEnding } from '../utils/computeEnding';

const PerformanceReview = React.lazy(() => import('../components/endings/PerformanceReview'));
const UnredactedReport = React.lazy(() => import('../components/endings/UnredactedReport'));
const FinalStatement = React.lazy(() => import('../components/endings/FinalStatement'));

type EndingStage = 'performance' | 'unredacted' | 'final';

const prefersReducedMotion =
  typeof window !== 'undefined'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;

const EndingFlow = () => {
  const { state, dispatch } = useGameStateContext();
  const [stage, setStage] = React.useState<EndingStage>('performance');

  const ending = React.useMemo(() => computeEnding(state), [state]);

  const handleContinueToUnredacted = React.useCallback(() => {
    setStage('unredacted');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleContinueToFinal = React.useCallback(() => {
    setStage('final');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleRestart = React.useCallback(() => {
    dispatch({ type: 'RESET' });
  }, [dispatch]);

  const isDarkStage = stage === 'unredacted' || stage === 'final';
  const activeTheme = isDarkStage ? unredactedTheme : corporateTheme;

  return (
    <ThemeProvider theme={activeTheme}>
      <CssBaseline />
      <Scene showAppBar={!isDarkStage} showProgress={false}>
        <React.Suspense
          fallback={
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
              Loading...
            </Box>
          }
        >
          <AnimatePresence mode="wait">
            {stage === 'performance' && (
              <motion.div
                key="performance"
                initial={prefersReducedMotion ? {} : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReducedMotion ? {} : { opacity: 0 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.5 }}
              >
                <PerformanceReview
                  gameState={state}
                  ending={ending}
                  onContinue={handleContinueToUnredacted}
                />
              </motion.div>
            )}
            {stage === 'unredacted' && (
              <motion.div
                key="unredacted"
                initial={prefersReducedMotion ? {} : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReducedMotion ? {} : { opacity: 0 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.5 }}
              >
                <UnredactedReport
                  gameState={state}
                  onContinue={handleContinueToFinal}
                />
              </motion.div>
            )}
            {stage === 'final' && (
              <motion.div
                key="final"
                initial={prefersReducedMotion ? {} : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReducedMotion ? {} : { opacity: 0 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.5 }}
              >
                <FinalStatement onRestart={handleRestart} />
              </motion.div>
            )}
          </AnimatePresence>
        </React.Suspense>
      </Scene>
    </ThemeProvider>
  );
};

export default EndingFlow;
