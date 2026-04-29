import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import CorporateAppBar from './CorporateAppBar';
import ProgressIndicator from './ProgressIndicator';

type SceneProps = {
  readonly children: React.ReactNode;
  readonly showAppBar?: boolean;
  readonly showProgress?: boolean;
  readonly currentDecisionIndex?: number;
  readonly maxWidth?: 'sm' | 'md' | 'lg' | 'xl';
};

const Scene = ({
  children,
  showAppBar = true,
  showProgress = false,
  currentDecisionIndex = 0,
  maxWidth = 'lg',
}: SceneProps) => {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.default',
      }}
    >
      {showAppBar && <CorporateAppBar />}
      {showProgress && <ProgressIndicator currentDecisionIndex={currentDecisionIndex} />}
      <Container
        maxWidth={maxWidth}
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          py: 4,
        }}
      >
        {children}
      </Container>
    </Box>
  );
};

export default React.memo(Scene);
