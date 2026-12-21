import React from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

import { Link } from 'react-router-dom';

import logo from '../../Assets/Images/Common/logo.png';

function AcademicJourney() {
    return (
        <Stack
            component="section"
            id="academic-journey"
            sx={{
                alignItems: 'center',
                justifyContent: 'space-around',
                gap: '24px'
            }}
        >

            <Box
                component="img"
                src={logo}
                alt="Ekalavya Emblem"
            />

            <Box className="journey-text">

                <Typography className="symbol">
                    KNOWLEDGE IS POWER
                </Typography>

                <Typography variant="h2">
                    Begin Your Academic Journey
                </Typography>

                <Typography>
                    Every achievement begins with the courage
                    to learn. Discover your strengths, pursue
                    your passion and shape your future at
                    Ekalavya University.
                </Typography>

                <Button
                    component={Link}
                    to="/departments"
                    variant="contained"
                    className="academic-button"
                    sx={{ margin: '4px' }}
                >
                    Explore Departments
                </Button>

                <Button
                    component={Link}
                    to="/signup"
                    variant="contained"
                    className="academic-button"
                    sx={{ margin: '4px' }}
                >
                    Register Now &rarr;
                </Button>

            </Box>

        </Stack>
    );
}

export default AcademicJourney;