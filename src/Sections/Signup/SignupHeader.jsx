import React from 'react';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

function SignupHeader() {
    return (
        <Box className="signup-header">

            <Typography variant="h2">
                Begin Your Journey
            </Typography>

            <Typography sx={{ color: '#D9B76E' }}>
                ━━━━ ◆ ━━━━
            </Typography>

            <Typography>
                Create your Ekalavya University account
            </Typography>

        </Box>
    );
}

export default SignupHeader;