import React from 'react';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';

function TeachingPhilosophy() {
    return (
        <Box component="section" id="faculty-philosophy">

            <Typography variant="h2">
                Beyond Teaching
            </Typography>

            <Typography>
                Educating minds. Building character.
                Inspiring futures.
            </Typography>

            <Container>

                <Grid
                    container
                    spacing={3}
                    sx={{
                        justifyContent: 'center'
                    }}
                >

                    {/* Knowledge */}

                    <Grid size={{ xs: 12, md: 4, lg: 3 }}>

                        <Box className="faculty-principle">

                            <Typography component="span">
                                I
                            </Typography>

                            <Typography variant="h3">
                                Knowledge
                            </Typography>

                            <Typography>
                                Developing strong academic foundations
                                and encouraging curiosity.
                            </Typography>

                        </Box>

                    </Grid>

                    {/* Mentorship */}

                    <Grid size={{ xs: 12, md: 4, lg: 3 }}>

                        <Box className="faculty-principle">

                            <Typography component="span">
                                II
                            </Typography>

                            <Typography variant="h3">
                                Mentorship
                            </Typography>

                            <Typography>
                                Guiding students towards personal
                                and professional excellence.
                            </Typography>

                        </Box>

                    </Grid>

                    {/* Innovation */}

                    <Grid size={{ xs: 12, md: 4, lg: 3 }}>

                        <Box className="faculty-principle">

                            <Typography component="span">
                                III
                            </Typography>

                            <Typography variant="h3">
                                Innovation
                            </Typography>

                            <Typography>
                                Encouraging research, creativity
                                and independent thinking.
                            </Typography>

                        </Box>

                    </Grid>

                </Grid>

            </Container>

        </Box>
    );
}

export default TeachingPhilosophy;