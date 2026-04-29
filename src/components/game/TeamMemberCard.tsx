import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import LinearProgress from '@mui/material/LinearProgress';
import Tooltip from '@mui/material/Tooltip';
import type { TeamMember } from '../../types/game';

type TeamMemberCardProps = {
  readonly member: TeamMember;
  readonly compact?: boolean;
};

const getEnergyColor = (burnoutLevel: number): 'success' | 'warning' | 'error' => {
  const energy = 100 - burnoutLevel;
  if (energy >= 60) return 'success';
  if (energy >= 35) return 'warning';
  return 'error';
};

const getInitials = (name: string): string =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase();

const energyBarTransition = {
  '& .MuiLinearProgress-bar': {
    transition: 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
  },
};

const TeamMemberCard = ({ member, compact = false }: TeamMemberCardProps) => {
  const energyLevel = 100 - member.burnoutLevel;
  const energyColor = getEnergyColor(member.burnoutLevel);

  if (compact) {
    return (
      <Tooltip title={`${member.displayName} — ${member.role} — Energy: ${energyLevel}%`} arrow>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            opacity: member.isStillEmployed ? 1 : 0.35,
            transition: 'opacity 0.5s ease',
          }}
        >
          <Avatar
            sx={{
              width: 28,
              height: 28,
              bgcolor: 'primary.light',
              fontSize: '0.65rem',
              fontWeight: 700,
            }}
          >
            {getInitials(member.displayName)}
          </Avatar>
          <Box sx={{ flex: 1, minWidth: 50 }}>
            <Typography
              variant="body2"
              sx={{ fontSize: '0.7rem', fontWeight: 600, lineHeight: 1.2 }}
            >
              {member.displayName.split(' ')[0]}
            </Typography>
            <LinearProgress
              variant="determinate"
              value={energyLevel}
              color={energyColor}
              sx={{ height: 3, borderRadius: 1.5, mt: 0.25, backgroundColor: 'action.hover', ...energyBarTransition }}
            />
          </Box>
        </Box>
      </Tooltip>
    );
  }

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 0.5,
        minWidth: 72,
        opacity: member.isStillEmployed ? 1 : 0.35,
        transition: 'opacity 0.5s ease',
      }}
    >
      <Avatar
        sx={{
          width: 36,
          height: 36,
          bgcolor: 'primary.light',
          fontSize: '0.8rem',
          fontWeight: 600,
        }}
      >
        {getInitials(member.displayName)}
      </Avatar>
      <Typography
        variant="body2"
        sx={{ fontSize: '0.7rem', fontWeight: 600, textAlign: 'center', lineHeight: 1.2 }}
      >
        {member.displayName.split(' ')[0]}
      </Typography>
      <Box sx={{ width: '100%', px: 0.5 }}>
        <LinearProgress
          variant="determinate"
          value={energyLevel}
          color={energyColor}
          sx={{ height: 3, borderRadius: 1.5, backgroundColor: 'action.hover', ...energyBarTransition }}
        />
      </Box>
    </Box>
  );
};

export default React.memo(TeamMemberCard);
