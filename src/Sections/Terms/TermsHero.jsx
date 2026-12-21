import React from 'react';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

function TermsHero() {
    return (
        <Box id="terms-hero">

            <Typography variant="h2">
                Terms & Conditions
            </Typography>

            <Typography sx={{ color: '#D9B76E' }}>
                ━━━━ ◆ ━━━━
            </Typography>

            <Typography>
                These Terms & Conditions govern your use of
                the Ekalavya University College Management
                System. By using this system, you agree
                to follow these terms.
            </Typography>

        </Box>
    );
}

export default TermsHero;