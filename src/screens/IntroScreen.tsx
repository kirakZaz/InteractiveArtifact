import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Divider from '@mui/material/Divider';
import { motion } from 'framer-motion';
import Scene from '../components/layout/Scene';

type IntroScreenProps = {
  readonly onStart: () => void;
};

const prefersReducedMotion =
  typeof window !== 'undefined'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;

const IntroScreen = ({ onStart }: IntroScreenProps) => {
  return (
    <Scene showAppBar={true} showProgress={false}>
      <motion.div
        initial={prefersReducedMotion ? {} : { opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.6 }}
        style={{ display: 'flex', flexDirection: 'column', gap: 24, flex: 1, justifyContent: 'center' }}
      >
        <Box sx={{ textAlign: 'center', mb: 2 }}>
          <Typography
            variant="h2"
            sx={{ fontWeight: 700, mb: 1, color: 'primary.main' }}
          >
            Welcome to Lumen Interactive
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 520, mx: 'auto' }}>
            Let&rsquo;s build something amazing together.
          </Typography>
        </Box>

        <Card sx={{ maxWidth: 780, mx: 'auto', width: '100%' }}>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h4" sx={{ mb: 2 }}>
              Your Onboarding Brief
            </Typography>

            <Typography variant="body1" sx={{ mb: 2, lineHeight: 1.7 }}>
              Congratulations on your promotion to <strong>Senior Producer</strong>. You are now leading
              <strong> Project Meridian</strong> — Lumen Interactive&rsquo;s flagship title, six weeks from launch.
            </Typography>

            <Typography variant="body1" sx={{ mb: 2, lineHeight: 1.7 }}>
              Your team is talented, passionate, and tired. The schedule is tight. Leadership is watching.
              Marketing has already committed to the date. Your job is to ship the game.
            </Typography>

            <Typography variant="body1" sx={{ mb: 2, lineHeight: 1.7 }}>
              Over the next six weeks, you will make a series of decisions. They will be presented as
              routine management tasks — approving leave, sending messages, allocating resources.
              Every choice is reasonable. Every choice has a cost.
            </Typography>

            <Divider sx={{ my: 2 }} />

            <Typography variant="body2" sx={{ color: 'text.secondary', fontStyle: 'italic', lineHeight: 1.6 }}>
              This is an interactive academic artefact responding to research on labour practices
              in the game industry. It takes approximately 5 minutes to complete.
            </Typography>
          </CardContent>
        </Card>

        <Box sx={{ textAlign: 'center', mt: 2 }}>
          <Button
            variant="contained"
            size="large"
            onClick={onStart}
            sx={{ px: 6, py: 1.5, fontSize: '1rem' }}
          >
            Begin Week 1
          </Button>
        </Box>
      </motion.div>
    </Scene>
  );
};

export default IntroScreen;
