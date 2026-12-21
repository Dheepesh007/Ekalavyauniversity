import React from 'react';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

import { Link } from 'react-router-dom';

import industry from '../../Assets/Images/About/collaboration.jpg';

function IndustryInteraction() {
    return (
        <Box
            component="section"
            id="industry-interaction"
            sx={{
                backgroundImage: `linear-gradient(to right,
                #180D0911, #180D09AA, #180D09 80%),
                url(${industry})`,

                '@media (max-width: 767px)': {
                    backgroundImage: `linear-gradient(
                    #180D0999, #180D09),
                    url(${industry})`
                }
            }}
        >

            <Box className="industry-text">

                <Typography sx={{ color: '#D9B76E' }}>
                    BEYOND THE CLASSROOM
                </Typography>

                <Typography variant="h2">
                    Connecting Education with Industry
                </Typography>

                <Typography>
                    Ekalavya University encourages industry
                    interaction through expert sessions,
                    workshops and professional development
                    activities.
                </Typography>

                <Typography>
                    Connecting academic knowledge with
                    real-world opportunities.
                </Typography>

                <Button
                    component={Link}
                    to="/academics"
                    variant="contained"
                    className="placement-button"
                >
                    Explore Academics &rarr;
                </Button>

            </Box>

        </Box>
    );
}

export default IndustryInteraction;