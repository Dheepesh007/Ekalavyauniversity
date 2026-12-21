import React from 'react';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

function FAQHero() {
    return (
        <Box component="section" id="faq-hero">

            <Typography sx={{ color: '#D9B76E' }}>
                UNIVERSITY HELP CENTRE
            </Typography>

            <Typography variant="h2">
                Frequently Asked Questions
            </Typography>

            <Typography sx={{ color: '#D9B76E' }}>
                ━━━━ ◆ ━━━━
            </Typography>

            <Typography>
                Find answers to common questions about
                Ekalavya University.
            </Typography>

        </Box>
    );
}

export default FAQHero;