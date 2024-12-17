import { Routes, Route } from "react-router-dom";
import Sidebar from "../components/SideBar";
// import { List, ListItem, ListItemText, Drawer, Typography, ListItemButton, Button } from '@mui/material';
// import Orders from "./Orders";
// import Properties from "./Properties";
import { FixedSizeList } from 'react-window';
import { Height } from "@mui/icons-material";
import {
    Box,
    Typography,
    Tabs,
    Tab,
    List,
    ListItem,
    ListItemText,
    Divider,
    Link,
  } from '@mui/material';
import Orders from "../components/Orders";

function createData(name, calories, fat, carbs, protein) {
    return { name, calories, fat, carbs, protein };
  }

function renderRow(props) {
    const { index, style } = props;
  
    return (
      <ListItem style={style} key={index} component="div" disablePadding>
        <ListItemButton>
          <ListItemText primary={`Item ${index + 1}`} />
          <ListItemText primary="description" />
          <ListItemText primary="description" />
        </ListItemButton>
      </ListItem>
    );
}

export default function Dashboard() {
      

    const rows = [
        createData('Frozen yoghurt', 159, 6.0, 24, 4.0),
        createData('Ice cream sandwich', 237, 9.0, 37, 4.3),
        createData('Eclair', 262, 16.0, 24, 6.0),
        createData('Cupcake', 305, 3.7, 67, 4.3),
        createData('Gingerbread', 356, 16.0, 49, 3.9),
      ];
    
      const mockOrders = [
        {
          id: 1598723,
          date: '2023-09-04',
          address: 'Unit 654/311 High Street, Kingsford NSW 2037',
          status: 'processing',
        },
        {
          id: 16124256,
          date: '2023-09-04',
          address: '45 Hills Street, Marrickville NSW 2301',
          status: 'completed',
        },
        {
          id: 16124257,
          date: '2023-09-04',
          address: '123 Bondi Road, Bondi Beach NSW 2026',
          status: 'processing',
        },
      ];


  return (
    <Box sx={{ display: "flex", width: '100vw', height: '100vh' }}>
        <Sidebar />
        <Box sx={{ flex: 1, justifyItems: 'center', alignContent: 'center', flexDirection: 'column', height: '100vh', width: '100%', background: '#a9a9a9' }}>
        <Orders />
        {/* <Box
        sx={{
          height: '80%', // Adjust height to take full available space
          overflow: 'auto', // Enable scrolling
          background: '#fff', // Optional background for the list
          borderRadius: '8px', // Optional styling
          width: '80%'
        }}
      >
        <List>
            {rows.map(order => (
                <ListItem>
                    <ListItemButton>
                        <ListItemText primary={order.address} />
                    </ListItemButton>
                </ListItem> 
            
            ))}
        </List>
      
      
      </Box> */}
        
        </Box>
    </Box>
  );
}
