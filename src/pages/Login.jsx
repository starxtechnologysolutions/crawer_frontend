import React, { useState } from 'react';
import { Box, Button, TextField, Typography } from '@mui/material';
import SignInCard from '../components/SignInCard';
import FetchFunc from '../components/API';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    const handleLogin = async (event) => {
        event.preventDefault();

        const loginRequest = {
            username: username,
            password: password,
        };

        try {
            // const response = await fetch('http://localhost:8080/login/', {
            //     method: 'POST',
            //     headers: {
            //         'Content-Type': 'application/json',
            //     },
            //     body: JSON.stringify(loginRequest),
            // });
            const response = await FetchFunc('/login/', 'POST', JSON.stringify(loginRequest));
            
            if (response.ok) {
                // Parse the response if login is successful
                const data = await response.json();
                // Store JWT token in cookies
                // document.cookie = `authToken=${data.token}; path=/; secure; HttpOnly; SameSite=Strict`;
                localStorage.setItem('username', response.username);
                window.location.href = '/dashboard'; // Redirect to a protected page
            } else {
                const error = await response.json();
                setErrorMessage(error.message || 'Login failed');
            }
        } catch (error) {
            setErrorMessage('An error occurred. Please try again.');
        }
    };

    return (
        // <div className="login-container">
        //     <h2>Login</h2>
        //     <form onSubmit={handleLogin}>
        //         <div>
        //             <label htmlFor="username">Username:</label>
        //             <input
        //                 type="text"
        //                 id="username"
        //                 name="username"
        //                 value={username}
        //                 onChange={(e) => setUsername(e.target.value)}
        //                 required
        //             />
        //         </div>

        //         <div>
        //             <label htmlFor="password">Password:</label>
        //             <input
        //                 type="password"
        //                 id="password"
        //                 name="password"
        //                 value={password}
        //                 onChange={(e) => setPassword(e.target.value)}
        //                 required
        //             />
        //         </div>

        //         <button type="submit">Login</button>
        //         {errorMessage && <div className="error-message">{errorMessage}</div>}
        //     </form>
        // </div>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100vw', height: '100vh', background: 'white' }}>
            <SignInCard />
        </Box>
    );
};

export default Login;
