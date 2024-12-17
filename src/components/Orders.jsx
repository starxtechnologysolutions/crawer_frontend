import React, { useState, useEffect } from 'react';
import {
    Box,
    Typography,
    Tabs,
    Tab,
    List,
    ListItem,
    Divider,
    Link,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Select,
    MenuItem,
    TextField,
  } from '@mui/material';

export default function Orders() {
//   const [orders, setOrders] = useState([]);
    const [filter, setFilter] = useState('all'); // 'all', 'processing', 'completed'
    const [open, setOpen] = useState(false); // For modal
    const [selectedOrder, setSelectedOrder] = useState(null);

    const handleOpen = (order) => {
        setSelectedOrder(order); // Set the selected order
        setOpen(true); // Open the modal
    };
    
      // Handle closing the modal
    const handleClose = () => {
        setOpen(false);
        setSelectedOrder(null); // Clear the selected order
    };
    
      // Handle updating the order status
    const handleStatusChange = (event) => {
        setSelectedOrder({
          ...selectedOrder,
          status: event.target.value,
        });
    };

  // Save the updated order (mock implementation)
  const handleSave = () => {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === selectedOrder.id
          ? { ...order, status: selectedOrder.status }
          : order
      )
    );
    handleClose();
  };

  const orders = [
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
      status: 'processing',
    },
    {
      id: 16124257,
      date: '2023-09-04',
      address: '123 Bondi Road, Bondi Beach NSW 2026',
      status: 'processing',
    },
    {
      id: 1598724,
      date: '2023-09-04',
      address: 'Unit 654/311 High Street, Kingsford NSW 2037',
      status: 'completed',
    },
    {
        id: 1598714,
        date: '2023-09-04',
        address: 'Unit 654/311 High Street, Kingsford NSW 2037',
        status: 'completed',
    },
    {
        id: 1598754,
        date: '2023-09-04',
        address: 'Unit 654/311 High Street, Kingsford NSW 2037',
        status: 'completed',
      },
      {
          id: 1598719,
          date: '2023-09-04',
          address: 'Unit 654/311 High Street, Kingsford NSW 2037',
          status: 'completed',
      },
    
  ];


  // Filter orders based on status
  const filteredOrders =
    filter === 'all' ? orders : orders.filter((order) => order.status === filter);

  return (
    <Box sx={{ padding: 2, backgroundColor: '#f9f9f9', borderRadius: 2, boxShadow: 1, width: '80%' }}>
      {/* Title */}
      <Typography variant="h5" color='black' sx={{ marginBottom: 2 }}>
        Orders
      </Typography>

      {/* Tabs for Filtering */}
      <Tabs
        value={filter}
        onChange={(e, newValue) => setFilter(newValue)}
        textColor="primary"
        indicatorColor="primary"
        sx={{ marginBottom: 2 }}
      >
        <Tab value="all" label="All" />
        <Tab value="processing" label="Processing" />
        <Tab value="completed" label="Completed" />
      </Tabs>

      {/* Orders List */}
      <Box
        sx={{
          background: '#fff',
          borderRadius: '8px',
          overflow: 'auto',
          height: 'calc(100vh - 200px)',
          maxHeight: 'calc(100vh - 200px)', // Makes the list scrollable if necessary
        }}
      >
        <List>
          {filteredOrders.map((order) => (
            <React.Fragment key={order.id}>
              <ListItem alignItems="flex-start" sx={{ paddingY: 2 }}>
                <Box sx={{ flex: 1 }}>
                  {/* Date */}
                  <Typography variant="body2" color="textSecondary" gutterBottom>
                    {order.date}
                  </Typography>

                  {/* Order Details */}
                  <Typography
                    variant="body1"
                    color="primary"
                    sx={{ fontWeight: 'bold', textDecoration: 'underline', cursor: 'pointer' }}
                  >
                    Order #{order.id}
                  </Typography>
                  <Typography variant="body2" color='black'>{order.address}</Typography>
                </Box>

                {/* "View Order" Link */}
                <Link onClick={() => handleOpen(order)} underline="hover" color="primary">
                  View order
                </Link>
              </ListItem>
              <Divider />
            </React.Fragment>
          ))}
        </List>
        
        {/* Order Details Modal */}
        <Dialog open={open} onClose={handleClose} fullWidth>
            <DialogTitle>Order #{selectedOrder?.id}</DialogTitle>
            <DialogContent>
              {/* Order Address */}
              <Typography variant="body1" gutterBottom>
                Address: {selectedOrder?.address}
              </Typography>
    
              {/* Order Details */}
              <Typography variant="body2" sx={{ marginBottom: 2 }}>
                Details: {selectedOrder?.details}
              </Typography>
    
              {/* Edit Status */}
              <Typography variant="body1" gutterBottom>
                Status:
              </Typography>
              <Select
                value={selectedOrder?.status || ''}
                onChange={handleStatusChange}
                fullWidth
              >
                <MenuItem value="processing">Processing</MenuItem>
                <MenuItem value="completed">Completed</MenuItem>
              </Select>
            </DialogContent>
            <DialogActions>
              <Button onClick={handleClose} color="secondary">
                Cancel
              </Button>
              <Button onClick={handleSave} variant="contained" color="primary">
                Save
              </Button>
            </DialogActions>
        </Dialog>
        
      </Box>
    </Box>
  );
};
