import React from 'react';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

import { Link } from 'react-router-dom';

import engineering from '../../Assets/Images/Homepage/engineering.png';
import management from '../../Assets/Images/Homepage/management.png';
import sciences from '../../Assets/Images/Homepage/sciences.png';
import arts from '../../Assets/Images/Homepage/arts-humanities.png';

function AboutSchools() {
    return (
        <Box component="section" id="about-schools">

            <Typography variant="h2">
                Our Academic Schools
            </Typography>

            <Typography>
                Different paths. One pursuit of excellence.
            </Typography>

            <Container>

                <Grid container spacing={3}>

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Card
                            className="about-school"
                            sx={{
                                backgroundImage: `url(${engineering})`
                            }}
                        >

                            <CardContent>

                                <Typography variant="h3">
                                    Engineering
                                </Typography>

                                <Typography>
                                    Technology and innovation.
                                </Typography>

                            </CardContent>

                        </Card>

                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Card
                            className="about-school"
                            sx={{
                                backgroundImage: `url(${management})`
                            }}
                        >

                            <CardContent>

                                <Typography variant="h3">
                                    Management
                                </Typography>

                                <Typography>
                                    Business and leadership.
                                </Typography>

                            </CardContent>

                        </Card>

                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Card
                            className="about-school"
                            sx={{
                                backgroundImage: `url(${sciences})`
                            }}
                        >

                            <CardContent>

                                <Typography variant="h3">
                                    Sciences
                                </Typography>

                                <Typography>
                                    Research and discovery.
                                </Typography>

                            </CardContent>

                        </Card>

                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Card
                            className="about-school"
                            sx={{
                                backgroundImage: `url(${arts})`
                            }}
                        >

                            <CardContent>

                                <Typography variant="h3">
                                    Arts & Humanities
                                </Typography>

                                <Typography>
                                    Creativity and culture.
                                </Typography>

                            </CardContent>

                        </Card>

                    </Grid>

                </Grid>

            </Container>

            <Button
                component={Link}
                to="/departments"
                variant="contained"
                className="about-button"
                sx={{ marginTop: '24px' }}
            >
                Explore Departments
            </Button>

        </Box>
    );
}

export default AboutSchools;