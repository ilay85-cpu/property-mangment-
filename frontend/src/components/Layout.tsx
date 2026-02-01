import React from 'react';
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  List,
  Typography,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  CssBaseline,
} from '@mui/material';
import {
  Dashboard,
  Business,
  People,
  KingBed,
  Receipt,
  Engineering,
} from '@mui/icons-material';

const drawerWidth = 240;

export default function Layout({ children, onNavigate }: any) {
  const menuItems = [
    { text: 'דשבורד', icon: <Dashboard />, id: 'dashboard' },
    { text: 'נכסים', icon: <Business />, id: 'properties' },
    { text: 'דירות', icon: <KingBed />, id: 'units' },
    { text: 'דיירים', icon: <People />, id: 'tenants' },
    { text: 'תשלומים', icon: <Receipt />, id: 'payments' },
    { text: 'קריאות שירות', icon: <Engineering />, id: 'service' },
  ];

  return (
    <Box sx={{ display: 'flex' }} dir="rtl">
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{
          zIndex: 1300,
          background: 'linear-gradient(45deg, #1e293b 30%, #334155 90%)',
        }}
      >
        <Toolbar>
          <Typography variant="h6" noWrap sx={{ fontWeight: 'bold' }}>
            PropTech - ניהול נכסים
          </Typography>
        </Toolbar>
      </AppBar>
      <Drawer
        variant="permanent"
        anchor="right"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': { width: drawerWidth, boxSizing: 'border-box' },
        }}
      >
        <Toolbar />
        <List>
          {menuItems.map((item) => (
            <ListItem key={item.id} disablePadding>
              <ListItemButton onClick={() => onNavigate(item.id)}>
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} sx={{ textAlign: 'right' }} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>
      <Box component="main" sx={{ flexGrow: 1, p: 3, mr: `${drawerWidth}px` }}>
        <Toolbar />
        {children}
      </Box>
    </Box>
  );
}
