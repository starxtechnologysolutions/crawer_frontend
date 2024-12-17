import React from 'react';
import { List, ListItem, ListItemText, Drawer, Typography, ListItemButton, ListItemIcon, Divider } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import HomeWorkIcon from '@mui/icons-material/HomeWork';
import { useNavigate } from 'react-router-dom';

export default function Sidebar() {

  const navigate = useNavigate();

  return (
    <Drawer
      variant="permanent"
      anchor="left"
      sx={{
        width: 240,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: 240,
          boxSizing: 'border-box',
        },
      }}
    >
    <Typography variant="h6" sx={{ padding: 2 }}>
        Dashboard
    </Typography>
    <List>
        <ListItemButton>
            <ListItemIcon>
                <ShoppingCartIcon />
            </ListItemIcon>
            <ListItemText primary="Customer orders" />
        </ListItemButton>
        <ListItemButton>
            <ListItemIcon>
                <ShoppingCartIcon />
            </ListItemIcon>
            <ListItemText primary="Partner orders" />
        </ListItemButton>
        <Divider />
        <ListItemButton>
            <ListItemIcon>
                <HomeWorkIcon />
            </ListItemIcon>
            <ListItemText primary="Properties" />
        </ListItemButton>
      </List>
    </Drawer>
  );
};



