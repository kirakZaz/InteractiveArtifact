import React from 'react';
import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';
import Typography from '@mui/material/Typography';
import { decisions } from '../../content/decisions';

type ProgressIndicatorProps = {
  readonly currentDecisionIndex: number;
};

const ProgressIndicator = ({ currentDecisionIndex }: ProgressIndicatorProps) => {
  const totalDecisions = decisions.length;
  const progress = (currentDecisionIndex / totalDecisions) * 100;
  const currentWeek = decisions[currentDecisionIndex]?.weekNumber ?? 6;

  return (
    <Box sx={{ width: '100%', px: 2, py: 1.5 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
        <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
          Week {currentWeek} of 6
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {currentDecisionIndex} of {totalDecisions} decisions made
        </Typography>
      </Box>
      <LinearProgress
        variant="determinate"
        value={progress}
        sx={{
          height: 6,
          borderRadius: 3,
          backgroundColor: 'action.hover',
          '& .MuiLinearProgress-bar': { borderRadius: 3 },
        }}
      />
    </Box>
  );
};

export default React.memo(ProgressIndicator);
