import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import MuiCard from '@mui/material/Card';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import FetchFunc from './API';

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

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({
      email: username,
      password: password,
    });
    onLogin(username, password); // Call the login handler passed as a prop
  };
  
  const handleLogin = async (event) => {
    event.preventDefault();

    const loginRequest = {
        username: username,
        password: password,
    };

    if (!username) {
      setErrors((prev) => ({ ...prev, username: 'Username is required' }));
      return;
    }
    if (!password) {
        setErrors((prev) => ({ ...prev, password: 'Password is required' }));
        return;
    }

    try {
        // const response = await fetch('http://localhost:8080/login/', {
        //     method: 'POST',
        //     headers: {
        //         'Content-Type': 'application/json',
        //     },
        //     body: JSON.stringify(loginRequest),
        //     credentials: 'include',
        // });
        const response = await FetchFunc('/login/', 'POST', JSON.stringify(loginRequest));

        if (response.ok) {
          // Parse the response if login is successful
          // const data = await response.json();
          // Store JWT token in cookies
          // document.cookie = `authToken=${data.token}; path=/; secure; HttpOnly; SameSite=Strict`;
          // window.location.href = '/dashboard'; // Redirect to a protected page
          navigate('/dashboard');
        } else if(response.status === 401) {
          // setErrors("Invalid username or password");
          setErrors((prev) => ({ ...prev, username: 'Invalid username or password' }));
        } else {
          const error = await response.json();
          // setErrors(error.message || 'Login failed');
          setErrors((prev) => ({ ...prev, username: error.message || 'Login failed' }));
        }
      } catch (error) {
        // setErrors('An error occurred. Please try again.');
        setErrors((prev) => ({ ...prev, username: 'An error occurred. Please try again.' }));
      }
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
            onSubmit={handleLogin}
            sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
        >
          <FormControl>
            <FormLabel>Username</FormLabel>
            <TextField
                error={!!errors.username}
                helperText={errors.username}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="username"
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
