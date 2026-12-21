import React from 'react';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';

function Programmes() {
    return (
        <Box component="section" id="academic-programmes">

            <Typography variant="h2">
                Academic Programmes
            </Typography>

            <Typography className="symbol">
                ━━━━ ◆ ━━━━
            </Typography>

            <Container>

                <Grid
                    container
                    spacing={3}
                    sx={{ justifyContent: 'center' }}
                >

                    {/* Undergraduate */}

                    <Grid size={{ xs: 12, md: 4, lg: 3 }}>

                        <Box className="programme">

                            <Typography component="span">
                                I
                            </Typography>

                            <Typography variant="h3">
                                Undergraduate
                            </Typography>

                            <Typography>
                                Build a strong foundation through
                                academic and professional learning.
                            </Typography>

                        </Box>

                    </Grid>

                    {/* Postgraduate */}

                    <Grid size={{ xs: 12, md: 4, lg: 3 }}>

                        <Box className="programme">

                            <Typography component="span">
                                II
                            </Typography>

                            <Typography variant="h3">
                                Postgraduate
                            </Typography>

                            <Typography>
                                Develop specialized knowledge and
                                advanced professional skills.
                            </Typography>

                        </Box>

                    </Grid>

                    {/* Research */}

                    <Grid size={{ xs: 12, md: 4, lg: 3 }}>

                        <Box className="programme">

                            <Typography component="span">
                                III
                            </Typography>

                            <Typography variant="h3">
                                Research
                            </Typography>

                            <Typography>
                                Discover new possibilities through
                                innovation and investigation.
                            </Typography>

                        </Box>

                    </Grid>

                </Grid>

            </Container>

        </Box>
    );
}

export default Programmes;