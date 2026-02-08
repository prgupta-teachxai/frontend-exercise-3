'use client';

import { useState, MouseEvent } from 'react';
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
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import Avatar from '@mui/material/Avatar';

const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  flexShrink: 0,
  backdropFilter: 'blur(24px)',
  borderBottom: '1px solid',
  borderColor: (theme.vars || theme).palette.divider,
  backgroundColor: theme.vars
    ? `rgba(${theme.vars.palette.background.defaultChannel} / 0.8)`
    : alpha(theme.palette.background.default, 0.8),
  padding: '8px 24px',
}));

// Figma Logo Component
const FigmaLogo = () => (
  <Box sx={{ width: 24, height: 36, mr: 2 }}>
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="36" fill="none" viewBox="0 0 480 720" aria-label="Logo">
      <path fill="#24CB71" d="M0 600c0-66.274 53.726-120 120-120h120v120c0 66.274-53.726 120-120 120S0 666.274 0 600"></path>
      <path fill="#FF7237" d="M240 0v240h120c66.274 0 120-53.726 120-120S426.274 0 360 0z"></path>
      <circle cx="359" cy="360" r="120" fill="#00B6FF"></circle>
      <path fill="#FF3737" d="M0 120c0 66.274 53.726 120 120 120h120V0H120C53.726 0 0 53.726 0 120"></path>
      <path fill="#874FFF" d="M0 360c0 66.274 53.726 120 120 120h120V240H120C53.726 240 0 293.726 0 360"></path>
    </svg>
  </Box>
);

export default function AppAppBar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsAnchor, setProductsAnchor] = useState<null | HTMLElement>(null);
  const [solutionsAnchor, setSolutionsAnchor] = useState<null | HTMLElement>(null);
  const [communityAnchor, setCommunityAnchor] = useState<null | HTMLElement>(null);
  const [resourcesAnchor, setResourcesAnchor] = useState<null | HTMLElement>(null);

  const toggleDrawer = (newOpen: boolean) => () => {
    setMobileOpen(newOpen);
  };

  const handleProductsClick = (event: MouseEvent<HTMLElement>) => {
    setProductsAnchor(event.currentTarget);
  };

  const handleSolutionsClick = (event: MouseEvent<HTMLElement>) => {
    setSolutionsAnchor(event.currentTarget);
  };

  const handleCommunityClick = (event: MouseEvent<HTMLElement>) => {
    setCommunityAnchor(event.currentTarget);
  };

  const handleResourcesClick = (event: MouseEvent<HTMLElement>) => {
    setResourcesAnchor(event.currentTarget);
  };

  const handleClose = () => {
    setProductsAnchor(null);
    setSolutionsAnchor(null);
    setCommunityAnchor(null);
    setResourcesAnchor(null);
  };

  return (
    <AppBar
      position="fixed"
      enableColorOnDark
      sx={{
        boxShadow: 0,
        bgcolor: 'background.paper',
        backgroundImage: 'none',
      }}
    >
      <StyledToolbar variant="dense" disableGutters>
        {/* Logo and Navigation */}
        <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', px: 0 }}>
          <FigmaLogo />
          
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5 }}>
            {/* Products Dropdown */}
            <Button
              variant="text"
              color="inherit"
              size="small"
              endIcon={<KeyboardArrowDownIcon />}
              onClick={handleProductsClick}
              sx={{ textTransform: 'none', color: 'text.primary' }}
            >
              Products
            </Button>
            <Menu
              anchorEl={productsAnchor}
              open={Boolean(productsAnchor)}
              onClose={handleClose}
              sx={{ mt: 1 }}
            >
              <MenuItem onClick={handleClose}>Design systems</MenuItem>
              <MenuItem onClick={handleClose}>Prototyping</MenuItem>
              <MenuItem onClick={handleClose}>UX design</MenuItem>
              <MenuItem onClick={handleClose}>Web design</MenuItem>
              <MenuItem onClick={handleClose}>Wireframing</MenuItem>
            </Menu>

            {/* Solutions Dropdown */}
            <Button
              variant="text"
              color="inherit"
              size="small"
              endIcon={<KeyboardArrowDownIcon />}
              onClick={handleSolutionsClick}
              sx={{ textTransform: 'none', color: 'text.primary' }}
            >
              Solutions
            </Button>
            <Menu
              anchorEl={solutionsAnchor}
              open={Boolean(solutionsAnchor)}
              onClose={handleClose}
              sx={{ mt: 1 }}
              PaperProps={{
                sx: {
                  minWidth: 600,
                }
              }}
            >
              <Box sx={{ p: 3, display: 'flex', gap: 6 }}>
                <Box>
                  <Box sx={{ mb: 2, fontWeight: 600, fontSize: '11px', color: 'text.secondary', letterSpacing: '0.5px' }}>
                    USE CASES
                  </Box>
                  <MenuItem onClick={handleClose}>Design systems</MenuItem>
                  <MenuItem onClick={handleClose}>Prototyping</MenuItem>
                  <MenuItem onClick={handleClose}>UX design</MenuItem>
                  <MenuItem onClick={handleClose}>Web design</MenuItem>
                  <MenuItem onClick={handleClose}>Wireframing</MenuItem>
                  <MenuItem onClick={handleClose}>Online whiteboard</MenuItem>
                  <MenuItem onClick={handleClose}>Agile</MenuItem>
                </Box>
                <Box>
                  <Box sx={{ mb: 2, fontWeight: 600, fontSize: '11px', color: 'text.secondary', letterSpacing: '0.5px' }}>
                    ROLES
                  </Box>
                  <MenuItem onClick={handleClose}>Design</MenuItem>
                  <MenuItem onClick={handleClose}>Engineering</MenuItem>
                  <MenuItem onClick={handleClose}>Product managers</MenuItem>
                </Box>
                <Box>
                  <Box sx={{ mb: 2, fontWeight: 600, fontSize: '11px', color: 'text.secondary', letterSpacing: '0.5px' }}>
                    ORGANIZATIONS
                  </Box>
                  <MenuItem onClick={handleClose}>Enterprise</MenuItem>
                  <MenuItem onClick={handleClose}>Education</MenuItem>
                  <MenuItem onClick={handleClose}>Government</MenuItem>
                </Box>
              </Box>
            </Menu>

            {/* Community Dropdown */}
            <Button
              variant="text"
              color="inherit"
              size="small"
              endIcon={<KeyboardArrowDownIcon />}
              onClick={handleCommunityClick}
              sx={{ textTransform: 'none', color: 'text.primary' }}
            >
              Community
            </Button>
            <Menu
              anchorEl={communityAnchor}
              open={Boolean(communityAnchor)}
              onClose={handleClose}
              sx={{ mt: 1 }}
            >
              <MenuItem onClick={handleClose}>Forums</MenuItem>
              <MenuItem onClick={handleClose}>Events</MenuItem>
              <MenuItem onClick={handleClose}>Best practices</MenuItem>
            </Menu>

            {/* Resources Dropdown */}
            <Button
              variant="text"
              color="inherit"
              size="small"
              endIcon={<KeyboardArrowDownIcon />}
              onClick={handleResourcesClick}
              sx={{ textTransform: 'none', color: 'text.primary' }}
            >
              Resources
            </Button>
            <Menu
              anchorEl={resourcesAnchor}
              open={Boolean(resourcesAnchor)}
              onClose={handleClose}
              sx={{ mt: 1 }}
            >
              <MenuItem onClick={handleClose}>Blog</MenuItem>
              <MenuItem onClick={handleClose}>Help center</MenuItem>
              <MenuItem onClick={handleClose}>Documentation</MenuItem>
            </Menu>

            {/* Pricing (no dropdown) */}
            <Button
              variant="text"
              color="inherit"
              size="small"
              sx={{ textTransform: 'none', color: 'text.primary' }}
            >
              Pricing
            </Button>
          </Box>
        </Box>

        {/* Right side buttons */}
        <Box
          sx={{
            display: { xs: 'none', md: 'flex' },
            gap: 2,
            alignItems: 'center',
          }}
        >
          <Button 
            color="inherit" 
            variant="text" 
            size="small"
            sx={{ textTransform: 'none', color: 'text.primary' }}
          >
            Log out
          </Button>
          <Button 
            color="primary" 
            variant="outlined" 
            size="small"
            sx={{ 
              textTransform: 'none',
              borderRadius: '6px',
              px: 2,
            }}
          >
            Contact sales
          </Button>
          <Avatar sx={{ width: 40, height: 40, bgcolor: '#874FFF' }}>
            K
          </Avatar>
        </Box>

        {/* Mobile menu */}
        <Box sx={{ display: { xs: 'flex', md: 'none' }, gap: 1 }}>
          <IconButton aria-label="Menu button" onClick={toggleDrawer(true)}>
            <MenuIcon />
          </IconButton>
          <Drawer
            anchor="top"
            open={mobileOpen}
            onClose={toggleDrawer(false)}
          >
            <Box sx={{ p: 2, backgroundColor: 'background.default' }}>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'flex-end',
                }}
              >
                <IconButton onClick={toggleDrawer(false)}>
                  <CloseRoundedIcon />
                </IconButton>
              </Box>

              <MenuItem>Products</MenuItem>
              <MenuItem>Solutions</MenuItem>
              <MenuItem>Community</MenuItem>
              <MenuItem>Resources</MenuItem>
              <MenuItem>Pricing</MenuItem>
              <Divider sx={{ my: 3 }} />
              <MenuItem>
                <Button color="primary" variant="outlined" fullWidth>
                  Contact sales
                </Button>
              </MenuItem>
              <MenuItem>
                <Button color="primary" variant="text" fullWidth>
                  Log out
                </Button>
              </MenuItem>
            </Box>
          </Drawer>
        </Box>
      </StyledToolbar>
    </AppBar>
  );
}