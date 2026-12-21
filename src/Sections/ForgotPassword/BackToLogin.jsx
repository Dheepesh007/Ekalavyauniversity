import React from 'react';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';

import { Link as RouterLink } from 'react-router-dom';

function BackToLogin() {
    return (
        <Box className="back-to-login">

            <Link
                component={RouterLink}
                to="/login"
                underline="none"
            >
                Back to Login
            </Link>

        </Box>
    );
}

export default BackToLogin;