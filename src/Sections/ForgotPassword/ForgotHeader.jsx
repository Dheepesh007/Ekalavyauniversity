import React from 'react';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

function ForgotHeader() {
    return (
        <Box className="forgot-header">

            <Typography variant="h2">
                Forgot Password?
            </Typography>

            <Typography sx={{ color: '#D9B76E' }}>
                ━━━━ ◆ ━━━━
            </Typography>

            <Typography>
                Enter your registered email address
                to reset your password.
            </Typography>

        </Box>
    );
}

export default ForgotHeader;