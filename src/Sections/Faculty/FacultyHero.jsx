import React from 'react';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import classroom from '../../Assets/Images/About/classroom.jpg';

function FacultyHero() {
    return (
        <Box
            component="section"
            id="faculty-hero"
            sx={{
                backgroundImage: `linear-gradient(
                #180D0977, #180D09EE),
                url(${classroom})`,

                backgroundPosition: 'center',
                backgroundSize: 'cover'
            }}
        >

            <Typography>
                WISDOM ◆ GUIDANCE ◆ LEADERSHIP
            </Typography>

            <Typography variant="h2">
                The Guardians of Knowledge
            </Typography>

            <Typography>
                Great institutions are built by great educators.
            </Typography>

            <Typography>
                Meet the mentors who inspire the next generation.
            </Typography>

        </Box>
    );
}

export default FacultyHero;