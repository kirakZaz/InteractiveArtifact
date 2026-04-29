import React from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { corporateTheme } from './theme/theme';
import { GameStateProvider, useGameStateContext } from './context/GameStateContext';
import IntroScreen from './screens/IntroScreen';
import GameScreen from './screens/GameScreen';
import EndingFlow from './screens/EndingFlow';

const AppContent = () => {
  const { state, dispatch } = useGameStateContext();

  const handleStart = React.useCallback(() => {
    dispatch({ type: 'START_GAME' });
  }, [dispatch]);

  switch (state.phase) {
    case 'intro':
      return <IntroScreen onStart={handleStart} />;
    case 'playing':
      return <GameScreen />;
    case 'ending':
      return <EndingFlow />;
    default:
      return null;
  }
};

const App = () => {
  return (
    <ThemeProvider theme={corporateTheme}>
      <CssBaseline />
      <GameStateProvider>
        <AppContent />
      </GameStateProvider>
    </ThemeProvider>
  );
};

export default App;
