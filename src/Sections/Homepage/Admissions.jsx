import React from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

import { Link } from 'react-router-dom';

import logo from '../../Assets/Images/Common/logo.png';

function Admissions() {
    return (
        <Stack
            component="section"
            id="admissions"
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

            <Box className="admission-text">

                <Typography sx={{ color: '#D9B76E' }}>
                    YOUR JOURNEY BEGINS HERE
                </Typography>

                <Typography variant="h2">
                    Rise. Learn. Lead.
                </Typography>

                <Typography>
                    Greatness begins with dedication. Discover your potential,
                    pursue your ambitions and build your legacy at
                    Ekalavya University.
                </Typography>

                <Button
                    component={Link}
                    to="/signup"
                    variant="contained"
                    className="home-button"
                >
                    Join Ekalavya &rarr;
                </Button>

            </Box>

        </Stack>
    );
}

export default Admissions;