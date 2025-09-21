import React from 'react';
import { AppBar, Toolbar, Typography, Box, IconButton } from '@mui/material';
import SearchBar from '../SearchBar';
import logo from '../../../assets/images/logo.png';
import doorIcon from '../../../assets/images/door-icon.svg';

const Header: React.FC = () => {
  return (
    <AppBar position="static" color="transparent" elevation={0} sx={{ backgroundColor: 'background.default', p: 2 }}>
      <Toolbar>
        <Box sx={{ display: 'flex', alignItems: 'center', width: '100%', justifyContent: 'space-between' }}>
          <img src={logo} alt="logo" style={{ height: '33px' }} />
          <Box sx={{ width: '846px' }}>
            <SearchBar />
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Typography variant="body1" sx={{ mr: 2 }}>
              François-Xavier Le Brun
            </Typography>
            <IconButton>
              <img src={doorIcon} alt="door icon" />
            </IconButton>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
