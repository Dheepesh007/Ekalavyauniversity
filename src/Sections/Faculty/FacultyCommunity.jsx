import React from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

import { Link } from 'react-router-dom';

function FacultyCommunity() {
    return (
        <Stack
            component="section"
            id="faculty-community"
            sx={{
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '24px'
            }}
        >

            <Box className="community-text">

                <Typography sx={{ color: '#D9B76E' }}>
                    LEARN FROM THE BEST
                </Typography>

                <Typography variant="h2">
                    Knowledge Today. Leadership Tomorrow.
                </Typography>

                <Typography>
                    Become a part of an academic community
                    that values learning, research,
                    mentorship and excellence.
                </Typography>

            </Box>

            <Box>

                <Button
                    component={Link}
                    to="/signup"
                    variant="outlined"
                    className="faculty-button"
                >
                    Join Ekalavya &rarr;
                </Button>

            </Box>

        </Stack>
    );
}

export default FacultyCommunity;