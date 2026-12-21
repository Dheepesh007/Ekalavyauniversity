import React from 'react';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

function AcademicOverview() {
    return (
        <Box component="section" id="department-overview">

            <Container>

                <Grid
                    container
                    sx={{ justifyContent: 'center' }}
                >

                    <Grid size={{ xs: 4, lg: 3 }}>

                        <Box className="department-stat">

                            <Typography variant="h2">
                                04
                            </Typography>

                            <Typography>
                                Academic Schools
                            </Typography>

                        </Box>

                    </Grid>

                    <Grid size={{ xs: 4, lg: 3 }}>

                        <Box className="department-stat">

                            <Typography variant="h2">
                                17
                            </Typography>

                            <Typography>
                                Departments
                            </Typography>

                        </Box>

                    </Grid>

                    <Grid size={{ xs: 4, lg: 3 }}>

                        <Box className="department-stat">

                            <Typography variant="h2">
                                01
                            </Typography>

                            <Typography>
                                Vision of Excellence
                            </Typography>

                        </Box>

                    </Grid>

                </Grid>

            </Container>

        </Box>
    );
}

export default AcademicOverview;