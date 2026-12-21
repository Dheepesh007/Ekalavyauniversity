import React from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

import { Link } from 'react-router-dom';

function PlacementClosing() {
    return (
        <Stack
            component="section"
            id="placement-closing"
            sx={{
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '24px'
            }}
        >

            <Box className="placement-closing-text">

                <Typography sx={{ color: '#D9B76E' }}>
                    YOUR NEXT CHAPTER
                </Typography>

                <Typography variant="h2">
                    Rise Towards Your Future
                </Typography>

                <Typography>
                    Your dedication today shapes your success
                    tomorrow. Take the next step towards your
                    professional ambitions.
                </Typography>

            </Box>

            <Box>

                <Button
                    component={Link}
                    to="/contact"
                    variant="contained"
                    className="placement-button"
                    sx={{ margin: '4px' }}
                >
                    Contact Us &rarr;
                </Button>

                <Button
                    component={Link}
                    to="/signup"
                    variant="contained"
                    className="placement-button"
                    sx={{ margin: '4px' }}
                >
                    Join Ekalavya
                </Button>

            </Box>

        </Stack>
    );
}

export default PlacementClosing;