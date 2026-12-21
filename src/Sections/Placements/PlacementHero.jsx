import React from 'react';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

import { Link } from 'react-router-dom';

import campus from '../../Assets/Images/Homepage/campus.png';

function PlacementHero() {
    return (
        <Box
            component="section"
            id="placement-hero"
            sx={{
                backgroundImage: `linear-gradient(#0006, #000D),
                url(${campus})`,
                backgroundPosition: 'center',
                backgroundSize: 'cover'
            }}
        >

            <Typography>
                PREPARE ◆ ACHIEVE ◆ LEAD
            </Typography>

            <Typography variant="h2">
                From Knowledge to Victory
            </Typography>

            <Typography>
                Preparing students for successful careers through
                practical learning, professional development and
                placement support.
            </Typography>

            <Button
                component={Link}
                to="/contact"
                variant="contained"
                className="placement-button"
            >
                Get In Touch
            </Button>

        </Box>
    );
}

export default PlacementHero;