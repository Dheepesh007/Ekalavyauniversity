import React from 'react';

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';

import SignupHeader from '../Sections/Signup/SignupHeader';
import SignupForm from '../Sections/Signup/SignupForm';
import SignupLogin from '../Sections/Signup/SignupLogin';

import campus from '../Assets/Images/Homepage/campus.png';

import '../Assets/Css/Signup.css';

function Signuppage() {
    return (
        <Box
            component="main"
            id="signup-section"
            sx={{
                backgroundImage: `linear-gradient(
                #0009, #000D),
                url(${campus})`
            }}
        >

            <Paper
                className="signup-card"
                elevation={0}
            >

                <SignupHeader />

                <SignupForm />

                <SignupLogin />

            </Paper>

        </Box>
    );
}

export default Signuppage;