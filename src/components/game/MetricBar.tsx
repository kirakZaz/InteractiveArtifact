import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import LinearProgress from '@mui/material/LinearProgress';
import type { Metric } from '../../types/game';

type MetricBarProps = {
  readonly metric: Metric;
  readonly compact?: boolean;
};

const getMetricColor = (value: number, invertBadGood: boolean): string => {
  const effectiveValue = invertBadGood ? 100 - value : value;
  if (effectiveValue >= 60) return 'success.main';
  if (effectiveValue >= 35) return 'warning.main';
  return 'error.main';
};

const MetricBar = ({ metric, compact = false }: MetricBarProps) => {
  const color = getMetricColor(metric.value, metric.invertBadGood ?? false);

  return (
    <Box sx={{ mb: compact ? 0.75 : 1.5 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.25 }}>
        <Typography
          variant="body2"
          sx={{ fontWeight: 600, fontSize: compact ? '0.75rem' : undefined }}
        >
          {metric.label}
        </Typography>
        <Typography
          variant="body2"
          sx={{
            color: 'text.secondary',
            fontSize: compact ? '0.75rem' : undefined,
            transition: 'color 0.4s ease',
          }}
        >
          {metric.value}%
        </Typography>
      </Box>
      <LinearProgress
        variant="determinate"
        value={metric.value}
        sx={{
          height: compact ? 4 : 7,
          borderRadius: compact ? 2 : 3.5,
          backgroundColor: 'action.hover',
          '& .MuiLinearProgress-bar': {
            borderRadius: compact ? 2 : 3.5,
            backgroundColor: color,
            transition: 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.6s ease',
          },
        }}
      />
    </Box>
  );
};

export default React.memo(MetricBar);
