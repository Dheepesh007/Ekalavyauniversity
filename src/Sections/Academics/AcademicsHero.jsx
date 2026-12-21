import React from 'react';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import library from '../../Assets/Images/About/library.jpg';

function AcademicsHero() {
    return (
        <Box
            component="section"
            id="academics-hero"
            sx={{
                backgroundImage: `linear-gradient(#0006, #000C),
                url(${library})`,

                backgroundPosition: 'center',
                backgroundSize: 'cover'
            }}
        >

            <Typography>
                KNOWLEDGE ◆ DISCIPLINE ◆ EXCELLENCE
            </Typography>

            <Typography variant="h2">
                The Pursuit of Knowledge
            </Typography>

            <Typography>
                Discover knowledge, develop skills and
                achieve academic excellence.
            </Typography>

        </Box>
    );
}

export default AcademicsHero;