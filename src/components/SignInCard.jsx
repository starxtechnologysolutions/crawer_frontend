import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import MuiCard from '@mui/material/Card';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

const Card = styled(MuiCard)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignSelf: 'center',
  width: '100%',
  padding: theme.spacing(4),
  gap: theme.spacing(2),
  boxShadow:
      'hsla(220, 30%, 5%, 0.05) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.05) 0px 15px 35px -5px',
  [theme.breakpoints.up('sm')]: {
    width: '450px',
  },
}));

export default function SignInCard({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({
      email: username,
      password: password,
    });
    onLogin(username, password); // Call the login handler passed as a prop
  };

  return (
      <Card variant="outlined">
        <Typography
            component="h1"
            variant="h4"
            sx={{ textAlign: 'center', fontWeight: 'bold' }}
        >
          Sign In
        </Typography>
        <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
        >
          <FormControl>
            <FormLabel>Email</FormLabel>
            <TextField
                error={!!errors.username}
                helperText={errors.username}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="your@email.com"
                variant="outlined"
                required
                fullWidth
            />
          </FormControl>
          <FormControl>
            <FormLabel>Password</FormLabel>
            <TextField
                error={!!errors.password}
                helperText={errors.password}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                placeholder="••••••"
                variant="outlined"
                required
                fullWidth
            />
          </FormControl>
          <Button type="submit" variant="contained" fullWidth>
            Sign In
          </Button>
        </Box>
      </Card>
  );
}
