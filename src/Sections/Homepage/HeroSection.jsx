import React from 'react';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

import { Link } from 'react-router-dom';

import campus from '../../Assets/Images/Homepage/campus.png';

function HeroSection() {
    return (
        <Box
            component="section"
            id="hero"
            sx={{
                backgroundImage: `linear-gradient(#0005, #000C),
                url(${campus})`,
                backgroundPosition: 'center',
                backgroundSize: 'cover'
            }}
        >

            <Typography>
                KNOWLEDGE ◆ DISCIPLINE ◆ EXCELLENCE
            </Typography>

            <Typography variant="h2">
                GREATNESS IS EARNED
            </Typography>

            <Typography>
                Knowledge is our strength. Excellence is our legacy.
            </Typography>

            <Button
                component={Link}
                to="/about"
                variant="contained"
                className="home-button"
            >
                Discover Ekalavya
            </Button>

        </Box>
    );
}

export default HeroSection;