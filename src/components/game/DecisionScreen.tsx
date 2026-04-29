import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import { motion } from 'framer-motion';
import DecisionCard from './DecisionCard';
import MetricBar from './MetricBar';
import TeamRoster from './TeamRoster';
import WeekTransition from './WeekTransition';
import { renderBoldText } from '../../utils/renderBoldText';
import type { Decision, GameState } from '../../types/game';

type DecisionScreenProps = {
  readonly decision: Decision;
  readonly gameState: GameState;
  readonly onChoose: (decisionId: string, optionId: string) => void;
  readonly showTransition: boolean;
  readonly transitionWeek: number;
  readonly onTransitionComplete: () => void;
};

const prefersReducedMotion =
  typeof window !== 'undefined'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;

const optionLetters: readonly ['A', 'B'] = ['A', 'B'];

const DecisionScreen = ({
  decision,
  gameState,
  onChoose,
  showTransition,
  transitionWeek,
  onTransitionComplete,
}: DecisionScreenProps) => {
  const [isLocked, setIsLocked] = React.useState(false);

  React.useEffect(() => {
    setIsLocked(false);
  }, [decision.id]);

  const handleChoose = React.useCallback(
    (optionId: string) => {
      if (isLocked) return;
      setIsLocked(true);
      onChoose(decision.id, optionId);
    },
    [isLocked, onChoose, decision.id],
  );

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        flex: 1,
        overflow: 'hidden',
      }}
    >
      {/* ═══ LEFT PANEL — Dashboard only ═══ */}
      <Box
        sx={{
          width: { xs: '100%', md: 240, lg: 280 },
          display: { xs: 'none', md: 'flex' },
          flexDirection: 'column',
          bgcolor: '#F0F3FA',
          p: { md: 2.5, lg: 3 },
          overflow: 'auto',
          flexShrink: 0,
          borderRight: '1px solid',
          borderColor: 'divider',
        }}
      >
        {/* Week badge */}
        <Box
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            bgcolor: 'primary.main',
            color: '#fff',
            px: 1.5,
            py: 0.5,
            borderRadius: 2,
            alignSelf: 'flex-start',
            mb: 3,
          }}
        >
          <Typography
            variant="body2"
            sx={{ fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}
          >
            Week {decision.weekNumber} of 6
          </Typography>
        </Box>

        {/* Metrics */}
        <Box sx={{ mb: 3 }}>
          <Typography
            variant="body2"
            sx={{
              fontWeight: 700,
              mb: 1.5,
              color: 'text.secondary',
              fontSize: '0.7rem',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
            }}
          >
            Studio Metrics
          </Typography>
          {gameState.studioMetrics.map((metric) => (
            <MetricBar key={metric.id} metric={metric} compact />
          ))}
        </Box>

        <Divider sx={{ mb: 2.5 }} />

        {/* Team */}
        <TeamRoster team={gameState.team} compact />
      </Box>

      {/* ═══ MAIN PANEL — Briefing + Decisions ═══ */}
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          minWidth: 0,
          overflow: 'hidden',
        }}
      >
        {/* Week transition overlay — covers only this panel */}
        <WeekTransition
          weekNumber={transitionWeek}
          isVisible={showTransition}
          onComplete={onTransitionComplete}
        />

        <motion.div
          key={decision.id}
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            flex: 1,
            overflow: 'auto',
          }}
        >
          <Box
            sx={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              p: { xs: 2.5, sm: 3, md: 4, lg: 5 },
              maxWidth: 860,
              mx: 'auto',
              width: '100%',
            }}
          >
            {/* Mobile: week + metrics strip */}
            <Box
              sx={{
                display: { xs: 'flex', md: 'none' },
                alignItems: 'center',
                gap: 1.5,
                mb: 2,
                flexWrap: 'wrap',
              }}
            >
              <Box
                sx={{
                  bgcolor: 'primary.main',
                  color: '#fff',
                  px: 1.25,
                  py: 0.25,
                  borderRadius: 1.5,
                  fontSize: '0.7rem',
                  fontWeight: 700,
                }}
              >
                W{decision.weekNumber}
              </Box>
              {gameState.studioMetrics.map((metric) => (
                <Typography
                  key={metric.id}
                  variant="body2"
                  sx={{ fontSize: '0.7rem', color: 'text.secondary' }}
                >
                  {metric.label}: {metric.value}%
                </Typography>
              ))}
            </Box>

            {/* Headline */}
            <Typography
              variant="h3"
              sx={{
                fontWeight: 700,
                mb: 1.5,
                color: 'text.primary',
                lineHeight: 1.3,
              }}
            >
              {decision.headline}
            </Typography>

            {/* Framing */}
            <Box sx={{ mb: { xs: 2.5, md: 3.5 } }}>
              {decision.framing.map((paragraph, paragraphIndex) => (
                <Typography
                  key={paragraphIndex}
                  variant="body1"
                  sx={{
                    color: 'text.secondary',
                    lineHeight: 1.8,
                    mb: paragraphIndex < decision.framing.length - 1 ? 1.25 : 0,
                  }}
                >
                  {renderBoldText(paragraph)}
                </Typography>
              ))}
            </Box>

            {/* Decision prompt + cards */}
            <Divider sx={{ mb: 2.5 }} />
            <Typography
              variant="body2"
              sx={{
                fontWeight: 700,
                color: 'text.disabled',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                fontSize: '0.75rem',
                mb: 2,
              }}
            >
              What will you do?
            </Typography>

            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                gap: 2,
              }}
            >
              {decision.options.map((option, optionIndex) => (
                <DecisionCard
                  key={option.id}
                  option={option}
                  optionLetter={optionLetters[optionIndex] ?? 'A'}
                  onChoose={handleChoose}
                  isLocked={isLocked}
                />
              ))}
            </Box>
          </Box>
        </motion.div>
      </Box>
    </Box>
  );
};

export default React.memo(DecisionScreen);
