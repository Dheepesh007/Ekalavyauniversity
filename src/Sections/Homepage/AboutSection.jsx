import React from 'react';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

import { Link } from 'react-router-dom';

import campus from '../../Assets/Images/Homepage/campus2.png';

function AboutSection() {
    return (
        <Box
            component="section"
            id="home-about"
            sx={{
                backgroundImage: `linear-gradient(to right,
                transparent 10%, #180D0966 40%, #180D09 75%),
                url(${campus})`,

                '@media (max-width: 767px)': {
                    backgroundImage: `linear-gradient(
                    #180D0966, #180D09EE), url(${campus})`
                }
            }}
        >

            <Box className="about-text">

                <Typography variant="h2">
                    A Legacy of Excellence
                </Typography>

                <Typography>
                    Inspired by the dedication of Ekalavya, our university
                    promotes knowledge, discipline, innovation and leadership,
                    shaping students into the leaders of tomorrow.
                </Typography>

                <Button
                    component={Link}
                    to="/about"
                    variant="outlined"
                    className="home-button"
                >
                    Know More &rarr;
                </Button>

            </Box>

        </Box>
    );
}

export default AboutSection;