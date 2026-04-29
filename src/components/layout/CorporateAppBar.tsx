import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import VideogameAssetIcon from '@mui/icons-material/VideogameAsset';

type CorporateAppBarProps = {
  readonly showRole?: boolean;
};

const CorporateAppBar = ({ showRole = true }: CorporateAppBarProps) => {
  return (
    <AppBar position="static" color="inherit" elevation={0}>
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <VideogameAssetIcon sx={{ color: 'primary.main', fontSize: 28 }} />
          <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>
            Lumen Interactive
          </Typography>
        </Box>
        {showRole && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Chip
              label="Project Meridian"
              size="small"
              color="primary"
              variant="outlined"
            />
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Kira, Senior Producer
            </Typography>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default React.memo(CorporateAppBar);
