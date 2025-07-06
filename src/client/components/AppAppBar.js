import * as React from 'react';
import { styled, alpha } from '@mui/material/styles';
import Box from '@mui/material/Box';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import MenuItem from '@mui/material/MenuItem';
import Drawer from '@mui/material/Drawer';
import MenuIcon from '@mui/icons-material/Menu';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import { Link } from 'react-router-dom';
import ColorModeIconDropdown from '../../shared-theme/ColorModeIconDropdown';
// import { useTheme } from '@mui/material/styles';
// const theme = useTheme();
// console.log(theme.breakpoints.values);
const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  flexShrink: 0,
  borderRadius: `calc(${theme.shape.borderRadius}px + 4px)`,
  backdropFilter: 'blur(24px)',
   border: '1px solid rgba(254, 254, 255, 0.25)',
  // borderColor: (theme.vars || theme).palette.divider,
  backgroundColor: theme.vars
    ? `rgba(${theme.vars.palette.background.defaultChannel} / 0.4)`
    : alpha(theme.palette.background.default, 0.4),
  boxShadow: (theme.vars || theme).shadows[1],
  padding: '8px 12px',
}));

export default function AppAppBar() {
  const [open, setOpen] = React.useState(false);

  // const handleDrawerOpen = () => setOpen(true);
  const handleDrawerOpen = () => {
  // console.log('Drawer open');
  setOpen(true);
};
  const handleDrawerClose = () => setOpen(false);

  const menuItems = [
    { label: 'Home', path: '/' },
    { label: 'O nas', path: '/o-firmie' },
    { label: 'Kontakt', path: '/kontakt' },
    { 
      label: 'Oferta', 
      path: '/oferta',
      submenu: [
        { label: 'Modernizacja', path: '/oferta/modernizacja-szaf' },
        { label: 'Programowanie', path: '/oferta/programowanie-plc' },
        { label: 'Prefabrykacja', path: '/oferta/prefabrykacja-szaf' },
        { label: 'Utrzymanie ruchu', path: '/oferta/utrzymanie-ruchu' },
      ]
    },
  ];

  return (
    <AppBar
      position="fixed"
      enableColorOnDark
      sx={{
        boxShadow: 0,
        bgcolor: 'transparent',
        backgroundImage: 'none',
        mt: 'calc(var(--template-frame-height, 0px) + 28px)',
            zIndex: (theme) => theme.zIndex.drawer + 1, // <-- dodaj to!

      }}
    >
      <Container maxWidth="lg">
        <StyledToolbar variant="dense" disableGutters>
          <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', px: 0 }}>
            <Box component="img" src="/static/images/LOGO.png" alt="Logo" sx={{ height: 40, mr: 2 }} />
            <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 2, alignItems: 'center', ml: 4 }}>
              {menuItems.map((item) => (
                <Button
                  key={item.label}
                  variant="text"
                  color="inherit"
                  size="medium"
                  component={Link}
                  to={item.path}
                  sx={{
                    fontWeight: 700,
                    textTransform: 'none',
                    fontSize: '1rem',
                    borderRadius: 2,
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Box>
          </Box>

          <Box sx={{ display: { xs: 'flex', md: 'none' }, gap: 1 }}>
            {/* <ColorModeIconDropdown size="medium" /> */}
            <IconButton aria-label="Menu button" onClick={handleDrawerOpen}>
              <MenuIcon />
            </IconButton>
            <Drawer
              anchor="top"
              open={open}
              onClose={handleDrawerClose}
              PaperProps={{
                // sx: {
                //   top: 'var(--template-frame-height, 0px)',
                // },
                  sx: {
    top: '80px', // lub wysokość Twojego AppBar
  },
              }}
            >
              <Box sx={{ p: 2, backgroundColor: 'background.default' }}>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                  }}
                >
                  <IconButton onClick={handleDrawerClose}>
                    <CloseRoundedIcon />
                  </IconButton>
                </Box>
                {menuItems.map((item) => (
                  <MenuItem
                    key={item.label}
                    component={Link}
                    to={item.path}
                    onClick={handleDrawerClose}
                    sx={{
                      fontWeight: 700,
                      fontSize: '1rem',
                      textTransform: 'none',
                      borderRadius: 2,
                    }}
                  >
                    {item.label}
                  </MenuItem>
                ))}
                <Divider sx={{ my: 3 }} />
              </Box>
            </Drawer>
          </Box>
        </StyledToolbar>
      </Container>
    </AppBar>
  );
}