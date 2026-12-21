import React from 'react';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

function PrivacyHero() {
    return (
        <Box id="privacy-hero">

            <Typography variant="h2">
                Privacy Policy
            </Typography>

            <Typography sx={{ color: '#D9B76E' }}>
                ━━━━ ◆ ━━━━
            </Typography>

            <Typography>
                <strong>Last Updated:</strong> 13 December 2026
            </Typography>

            <Typography>
                Ekalavya University respects your privacy and
                is committed to protecting your personal
                information when you use our College
                Management System.
            </Typography>

        </Box>
    );
}

export default PrivacyHero;