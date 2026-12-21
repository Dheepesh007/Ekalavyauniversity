import React from 'react';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';

import { Link } from 'react-router-dom';

import engineering from '../../Assets/Images/Homepage/engineering.png';
import management from '../../Assets/Images/Homepage/management.png';
import sciences from '../../Assets/Images/Homepage/sciences.png';
import arts from '../../Assets/Images/Homepage/arts-humanities.png';

function FacultySchools() {
    return (
        <Box component="section" id="faculty-schools">

            <Typography variant="h2">
                Discover Our Academic Schools
            </Typography>

            <Typography>
                Different disciplines. A shared commitment
                to excellence.
            </Typography>

            <Container>

                <Grid
                    container
                    spacing={3}
                    sx={{
                        justifyContent: 'center',
                        marginTop: '16px',
                        marginBottom: '16px'
                    }}
                >

                    {/* Engineering */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Box
                            component={Link}
                            to="/departments"
                            className="faculty-school"
                            sx={{
                                backgroundImage: `url(${engineering})`
                            }}
                        >

                            <Typography variant="h3">
                                Engineering &rarr;
                            </Typography>

                        </Box>

                    </Grid>

                    {/* Management */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Box
                            component={Link}
                            to="/departments"
                            className="faculty-school"
                            sx={{
                                backgroundImage: `url(${management})`
                            }}
                        >

                            <Typography variant="h3">
                                Management &rarr;
                            </Typography>

                        </Box>

                    </Grid>

                    {/* Sciences */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Box
                            component={Link}
                            to="/departments"
                            className="faculty-school"
                            sx={{
                                backgroundImage: `url(${sciences})`
                            }}
                        >

                            <Typography variant="h3">
                                Sciences &rarr;
                            </Typography>

                        </Box>

                    </Grid>

                    {/* Arts and Humanities */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Box
                            component={Link}
                            to="/departments"
                            className="faculty-school"
                            sx={{
                                backgroundImage: `url(${arts})`
                            }}
                        >

                            <Typography variant="h3">
                                Arts & Humanities &rarr;
                            </Typography>

                        </Box>

                    </Grid>

                </Grid>

            </Container>

        </Box>
    );
}

export default FacultySchools;