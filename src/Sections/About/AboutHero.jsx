import React from 'react';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

import { Link } from 'react-router-dom';

import campus from '../../Assets/Images/About/about-campus.png';

function AboutHero() {
    return (
        <Box
            component="section"
            id="about-hero"
            sx={{
                backgroundImage: `linear-gradient(to right,
                #180D09, #180D09DD, #180D0922),
                url(${campus})`,

                '@media (max-width: 767px)': {
                    backgroundImage: `linear-gradient(
                    #180D0977, #180D09EE), url(${campus})`
                }
            }}
        >

            <Box className="about-intro-text">

                <Typography sx={{ color: '#D9B76E' }}>
                    THE SPIRIT OF EKALAVYA
                </Typography>

                <Typography variant="h2">
                    Built on Dedication.
                    <br />
                    Driven by Knowledge.
                </Typography>

                <Typography>
                    ━━━━ ◆ ━━━━
                </Typography>

                <Typography>
                    Ekalavya University is envisioned as a place where
                    knowledge, dedication and innovation come together.
                </Typography>

                <Typography>
                    Inspired by Ekalavya's determination, we encourage
                    academic excellence, practical skills and lifelong learning.
                </Typography>

                <Button
                    component={Link}
                    to="/academics"
                    variant="contained"
                    className="about-button"
                >
                    Discover Our Academics
                </Button>

            </Box>

        </Box>
    );
}

export default AboutHero;