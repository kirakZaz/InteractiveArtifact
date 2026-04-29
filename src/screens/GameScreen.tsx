import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import LinearProgress from '@mui/material/LinearProgress';
import VideogameAssetIcon from '@mui/icons-material/VideogameAsset';
import DecisionScreen from '../components/game/DecisionScreen';
import { decisions } from '../content/decisions';
import { useGameStateContext } from '../hooks/useGameState';

const GameScreen = () => {
  const { state, dispatch } = useGameStateContext();
  const [showTransition, setShowTransition] = React.useState(false);
  const [transitionWeek, setTransitionWeek] = React.useState(1);
  const previousWeekRef = React.useRef<number | null>(null);

  const currentDecision = decisions[state.currentDecisionIndex];
  const totalDecisions = decisions.length;
  const progress = (state.currentDecisionIndex / totalDecisions) * 100;

  React.useEffect(() => {
    if (!currentDecision) return;

    const currentWeek = currentDecision.weekNumber;
    if (previousWeekRef.current !== null && currentWeek !== previousWeekRef.current) {
      setTransitionWeek(currentWeek);
      setShowTransition(true);
    }
    previousWeekRef.current = currentWeek;
  }, [currentDecision]);

  const handleTransitionComplete = React.useCallback(() => {
    setShowTransition(false);
  }, []);

  const handleChoose = React.useCallback(
    (decisionId: string, optionId: string) => {
      dispatch({ type: 'MAKE_DECISION', decisionId, optionId });
    },
    [dispatch],
  );

  if (!currentDecision) {
    return null;
  }

  return (
    <Box
      sx={{
        height: '100vh',
        width: '100vw',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.default',
        overflow: 'hidden',
        position: 'fixed',
        inset: 0,
      }}
    >
      {/* ═══ Top bar — minimal chrome ═══ */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: { xs: 2, sm: 3 },
          py: 1,
          borderBottom: '1px solid',
          borderColor: 'divider',
          bgcolor: 'background.paper',
          flexShrink: 0,
          minHeight: 48,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <VideogameAssetIcon sx={{ color: 'primary.main', fontSize: 22 }} />
          <Typography
            variant="body2"
            sx={{ fontWeight: 700, color: 'primary.main', fontSize: '0.85rem' }}
          >
            Lumen Interactive
          </Typography>
        </Box>

        <Box
          sx={{
            display: { xs: 'none', sm: 'flex' },
            alignItems: 'center',
            gap: 2,
            flex: 1,
            maxWidth: 320,
            mx: 4,
          }}
        >
          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{
              flex: 1,
              height: 4,
              borderRadius: 2,
              bgcolor: 'action.hover',
              '& .MuiLinearProgress-bar': { borderRadius: 2 },
            }}
          />
          <Typography
            variant="body2"
            sx={{ fontSize: '0.75rem', color: 'text.secondary', whiteSpace: 'nowrap' }}
          >
            {state.currentDecisionIndex}/{totalDecisions}
          </Typography>
        </Box>

        <Typography
          variant="body2"
          sx={{ color: 'text.secondary', fontSize: '0.8rem', display: { xs: 'none', sm: 'block' } }}
        >
          Kira, Senior Producer
        </Typography>

        <Typography
          variant="body2"
          sx={{
            display: { xs: 'block', sm: 'none' },
            color: 'text.secondary',
            fontSize: '0.75rem',
          }}
        >
          {state.currentDecisionIndex}/{totalDecisions}
        </Typography>
      </Box>

      {/* ═══ Main content ═══ */}
      <Box sx={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        <DecisionScreen
          decision={currentDecision}
          gameState={state}
          onChoose={handleChoose}
          showTransition={showTransition}
          transitionWeek={transitionWeek}
          onTransitionComplete={handleTransitionComplete}
        />
      </Box>
    </Box>
  );
};

export default GameScreen;
