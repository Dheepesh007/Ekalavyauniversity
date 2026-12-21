import React from 'react';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

function VisionMission() {
    return (
        <Box component="section" id="vision">

            <Typography variant="h2">
                Our Purpose
            </Typography>

            <Typography>
                Shaping curious minds for an evolving world.
            </Typography>

            <Container>

                <Grid
                    container
                    spacing={3}
                    sx={{
                        justifyContent: 'center',
                        textAlign: 'left'
                    }}
                >

                    {/* Vision */}

                    <Grid size={{ xs: 12, md: 5 }}>

                        <Box className="vision-box">

                            <Typography sx={{ color: '#D9B76E' }}>
                                01 / THE FUTURE
                            </Typography>

                            <Typography variant="h3">
                                Our Vision
                            </Typography>

                            <Typography>
                                To inspire learners through knowledge,
                                innovation and lifelong learning.
                            </Typography>

                        </Box>

                    </Grid>

                    {/* Mission */}

                    <Grid size={{ xs: 12, md: 5 }}>

                        <Box className="vision-box">

                            <Typography sx={{ color: '#D9B76E' }}>
                                02 / THE JOURNEY
                            </Typography>

                            <Typography variant="h3">
                                Our Mission
                            </Typography>

                            <Typography>
                                To encourage academic excellence,
                                practical skills, discipline and
                                responsible leadership.
                            </Typography>

                        </Box>

                    </Grid>

                </Grid>

            </Container>

        </Box>
    );
}

export default VisionMission;