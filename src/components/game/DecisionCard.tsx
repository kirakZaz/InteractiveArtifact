import React from 'react';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import type { DecisionOption } from '../../types/game';

type DecisionCardProps = {
  readonly option: DecisionOption;
  readonly optionLetter: 'A' | 'B';
  readonly onChoose: (optionId: string) => void;
  readonly isLocked?: boolean;
};

const DecisionCard = ({ option, optionLetter, onChoose, isLocked = false }: DecisionCardProps) => {
  const handleClick = React.useCallback(() => {
    if (!isLocked) {
      onChoose(option.id);
    }
  }, [isLocked, onChoose, option.id]);

  return (
    <ButtonBase
      onClick={handleClick}
      disabled={isLocked}
      focusRipple
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'stretch',
        textAlign: 'left',
        flex: 1,
        borderRadius: 3,
        border: '2px solid',
        borderColor: 'divider',
        bgcolor: 'background.paper',
        p: 0,
        overflow: 'hidden',
        opacity: isLocked ? 0.45 : 1,
        cursor: isLocked ? 'default' : 'pointer',
        transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
        '&:hover': isLocked
          ? {}
          : {
              borderColor: 'primary.main',
              transform: 'translateY(-6px)',
              boxShadow: '0 20px 40px rgba(46, 91, 255, 0.18)',
              '& .card-accent': { width: 6 },
              '& .card-arrow': {
                opacity: 1,
                transform: 'translateX(0)',
              },
              '& .card-badge': {
                bgcolor: 'primary.main',
                color: '#fff',
              },
              '& .card-cta': { color: 'primary.main' },
            },
        '&:focus-visible': {
          outline: '3px solid',
          outlineColor: 'primary.main',
          outlineOffset: 2,
        },
      }}
    >
      {/* Left accent strip */}
      <Box
        className="card-accent"
        sx={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: 0,
          bgcolor: 'primary.main',
          transition: 'width 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
          borderRadius: '12px 0 0 12px',
          zIndex: 1,
        }}
      />

      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 1,
          p: { xs: 2, sm: 2.5 },
          flex: 1,
          position: 'relative',
        }}
      >
        {/* Header row: badge + label */}
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
          <Box
            className="card-badge"
            sx={{
              width: 32,
              height: 32,
              borderRadius: 1.5,
              bgcolor: '#EEF1FF',
              color: 'primary.main',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: '0.85rem',
              flexShrink: 0,
              transition: 'all 0.2s ease',
            }}
          >
            {optionLetter}
          </Box>
          <Typography
            variant="h5"
            sx={{ fontWeight: 700, flex: 1, lineHeight: 1.3 }}
          >
            {option.label}
          </Typography>
        </Box>

        {/* Description */}
        {option.subLabel && (
          <Typography
            variant="body2"
            sx={{ color: 'text.secondary', lineHeight: 1.6, pl: 0.25 }}
          >
            {option.subLabel}
          </Typography>
        )}

        {/* CTA row */}
        <Box
          className="card-cta"
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 0.5,
            mt: 'auto',
            pt: 0.75,
            color: 'text.disabled',
            transition: 'color 0.2s ease',
          }}
        >
          <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.8rem' }}>
            Choose this
          </Typography>
          <ArrowForwardIcon
            className="card-arrow"
            sx={{
              fontSize: 16,
              opacity: 0,
              transform: 'translateX(-6px)',
              transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          />
        </Box>
      </Box>
    </ButtonBase>
  );
};

export default React.memo(DecisionCard);
