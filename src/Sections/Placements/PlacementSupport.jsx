import React from 'react';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';

function PlacementSupport() {
    return (
        <Box component="section" id="placement-support">

            <Typography variant="h2">
                Our Placement Support
            </Typography>

            <Typography>
                Empowering students to achieve their
                professional goals.
            </Typography>

            <Container>

                <Grid container spacing={3}>

                    {/* Career Guidance */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Box className="support-item">

                            <Typography component="div" className="number">
                                I
                            </Typography>

                            <Typography variant="h3">
                                Career Guidance
                            </Typography>

                            <Typography>
                                Identifying suitable career opportunities
                                and professional paths.
                            </Typography>

                        </Box>

                    </Grid>

                    {/* Resume Building */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Box className="support-item">

                            <Typography component="div" className="number">
                                II
                            </Typography>

                            <Typography variant="h3">
                                Resume Building
                            </Typography>

                            <Typography>
                                Presenting qualifications and
                                professional skills effectively.
                            </Typography>

                        </Box>

                    </Grid>

                    {/* Interview Preparation */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Box className="support-item">

                            <Typography component="div" className="number">
                                III
                            </Typography>

                            <Typography variant="h3">
                                Interview Preparation
                            </Typography>

                            <Typography>
                                Developing communication, confidence
                                and interview skills.
                            </Typography>

                        </Box>

                    </Grid>

                    {/* Placement Assistance */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Box className="support-item">

                            <Typography component="div" className="number">
                                IV
                            </Typography>

                            <Typography variant="h3">
                                Placement Assistance
                            </Typography>

                            <Typography>
                                Supporting students in exploring
                                employment opportunities.
                            </Typography>

                        </Box>

                    </Grid>

                </Grid>

            </Container>

        </Box>
    );
}

export default PlacementSupport;