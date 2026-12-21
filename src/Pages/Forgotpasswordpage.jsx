import React from 'react';

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';

import ForgotHeader from '../Sections/ForgotPassword/ForgotHeader';
import ForgotForm from '../Sections/ForgotPassword/ForgotForm';
import BackToLogin from '../Sections/ForgotPassword/BackToLogin';

import '../Assets/Css/ForgotPassword.css';

function Forgotpasswordpage() {
    return (
        <Box
            component="main"
            id="forgot-password-section"
        >

            <Paper
                className="forgot-card"
                elevation={0}
            >

                <ForgotHeader />

                <ForgotForm />

                <BackToLogin />

            </Paper>

        </Box>
    );
}

export default Forgotpasswordpage;