import React from 'react';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

function LoginHeader() {
    return (
        <Box className="login-header">

            <Typography variant="h2">
                Welcome to Ekalavya
            </Typography>

            <Typography sx={{ color: '#D9B76E' }}>
                ━━━━ ◆ ━━━━
            </Typography>

            <Typography>
                Access your College Management System
            </Typography>

        </Box>
    );
}

export default LoginHeader;