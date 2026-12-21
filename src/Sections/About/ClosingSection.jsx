import React from 'react';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

import { Link } from 'react-router-dom';

function ClosingSection() {
    return (
        <Box component="section" id="about-closing">

            <Typography sx={{ color: '#D9B76E' }}>
                ━━━━ ◆ ━━━━
            </Typography>

            <Typography variant="h2">
                Every Legacy Begins with Dedication.
            </Typography>

            <Typography>
                Discover your potential. Create your own legacy.
            </Typography>

            <Button
                component={Link}
                to="/signup"
                variant="contained"
                className="about-button"
            >
                Begin Your Journey &rarr;
            </Button>

        </Box>
    );
}

export default ClosingSection;