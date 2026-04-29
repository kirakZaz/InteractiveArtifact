import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TeamMemberCard from './TeamMemberCard';
import type { TeamMember } from '../../types/game';

type TeamRosterProps = {
  readonly team: ReadonlyArray<TeamMember>;
  readonly compact?: boolean;
};

const TeamRoster = ({ team, compact = false }: TeamRosterProps) => {
  if (compact) {
    return (
      <Box>
        <Typography
          variant="body2"
          sx={{
            fontWeight: 700,
            mb: 1,
            color: 'text.secondary',
            fontSize: '0.7rem',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
          }}
        >
          Team
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
          {team.map((member) => (
            <TeamMemberCard key={member.id} member={member} compact />
          ))}
        </Box>
      </Box>
    );
  }

  return (
    <Box>
      <Typography
        variant="body2"
        sx={{ fontWeight: 600, mb: 1.5, color: 'text.secondary' }}
      >
        Your Team
      </Typography>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-around',
          gap: 1,
          flexWrap: 'wrap',
        }}
      >
        {team.map((member) => (
          <TeamMemberCard key={member.id} member={member} />
        ))}
      </Box>
    </Box>
  );
};

export default React.memo(TeamRoster);
