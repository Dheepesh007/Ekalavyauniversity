import React from 'react';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

function CoreValues() {
    return (
        <Box component="section" id="values">

            <Typography variant="h2">
                The Four Pillars of Ekalavya
            </Typography>

            <Typography>
                The principles that define our institution.
            </Typography>

            <Container>

                <Grid container spacing={3}>

                    {/* Knowledge */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Box className="pillar">

                            <Typography component="span">
                                I
                            </Typography>

                            <Typography variant="h3">
                                Knowledge
                            </Typography>

                            <Typography>
                                Encouraging curiosity and academic
                                understanding.
                            </Typography>

                        </Box>

                    </Grid>

                    {/* Integrity */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Box className="pillar">

                            <Typography component="span">
                                II
                            </Typography>

                            <Typography variant="h3">
                                Integrity
                            </Typography>

                            <Typography>
                                Upholding honesty, ethics and
                                moral responsibility.
                            </Typography>

                        </Box>

                    </Grid>

                    {/* Discipline */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Box className="pillar">

                            <Typography component="span">
                                III
                            </Typography>

                            <Typography variant="h3">
                                Discipline
                            </Typography>

                            <Typography>
                                Developing consistency, focus and
                                self-reliance.
                            </Typography>

                        </Box>

                    </Grid>

                    {/* Innovation */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Box className="pillar">

                            <Typography component="span">
                                IV
                            </Typography>

                            <Typography variant="h3">
                                Innovation
                            </Typography>

                            <Typography>
                                Encouraging creativity, exploration
                                and new ideas.
                            </Typography>

                        </Box>

                    </Grid>

                </Grid>

            </Container>

        </Box>
    );
}

export default CoreValues;