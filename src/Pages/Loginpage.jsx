import React from 'react';

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';

import LoginHeader from '../Sections/Login/LoginHeader';
import LoginForm from '../Sections/Login/LoginForm';
import GoogleLogin from '../Sections/Login/GoogleLogin';
import LoginRegister from '../Sections/Login/LoginRegister';

import campus from '../Assets/Images/Homepage/campus.png';

import '../Assets/Css/Login.css';

function Loginpage() {
    return (
        <Box
            component="main"
            id="login-section"
            sx={{
                backgroundImage: `linear-gradient(
                #0009, #000D),
                url(${campus})`
            }}
        >

            <Paper
                className="login-card"
                elevation={0}
            >

                <LoginHeader />

                <LoginForm />

                <GoogleLogin />

                <LoginRegister />

            </Paper>

        </Box>
    );
}

export default Loginpage;