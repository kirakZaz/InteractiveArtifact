import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import MetricBar from '../game/MetricBar';
import type { GameState, EndingVariant } from '../../types/game';

type PerformanceReviewProps = {
  readonly gameState: GameState;
  readonly ending: EndingVariant;
  readonly onContinue: () => void;
};

const PerformanceReview = ({ gameState, ending, onContinue }: PerformanceReviewProps) => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, maxWidth: 960, mx: 'auto', width: '100%' }}>
      <Box sx={{ textAlign: 'center', mb: 2 }}>
        <CheckCircleOutlineIcon sx={{ fontSize: 56, color: 'success.main', mb: 1.5 }} />
        <Typography variant="h1" sx={{ fontWeight: 700, mb: 1.5 }}>
          {ending.headlineMessage}
        </Typography>
        <Chip
          label={ending.performanceRating}
          color="success"
          sx={{ fontWeight: 700, fontSize: '0.875rem' }}
        />
      </Box>

      <Card>
        <CardContent>
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 0.5, fontWeight: 600 }}>
            From Leadership
          </Typography>
          <Typography variant="body1" sx={{ fontStyle: 'italic', lineHeight: 1.7 }}>
            {ending.leadershipQuote}
          </Typography>
        </CardContent>
      </Card>

      <Paper
        elevation={0}
        sx={{ p: 3, bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider' }}
      >
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
          Final Project Metrics
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 2 }}>
          {gameState.studioMetrics.map((metric) => (
            <MetricBar key={metric.id} metric={metric} />
          ))}
        </Box>
        <Divider sx={{ my: 2 }} />
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {ending.metricsCommentary}
        </Typography>
      </Paper>

      <Paper
        elevation={0}
        sx={{ p: 3, bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider', textAlign: 'center' }}
      >
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
          Decisions made: {gameState.decisionHistory.length}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Team members: {gameState.team.filter((member) => member.isStillEmployed).length} / {gameState.team.length} active
        </Typography>
      </Paper>

      <Box sx={{ textAlign: 'center', mt: 2 }}>
        <Button variant="contained" size="large" onClick={onContinue}>
          Continue
        </Button>
      </Box>
    </Box>
  );
};

export default PerformanceReview;
