import React from 'react';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

import { Link } from 'react-router-dom';

import engineering from '../../Assets/Images/Homepage/engineering.png';
import management from '../../Assets/Images/Homepage/management.png';
import sciences from '../../Assets/Images/Homepage/sciences.png';
import arts from '../../Assets/Images/Homepage/arts-humanities.png';

function AcademicSchools() {
    return (
        <Box component="section" id="schools">

            <Typography variant="h2" sx={{ marginBottom: '24px' }}>
                Our Academic Schools
            </Typography>

            <Container maxWidth={false} className="schools-container">

                <Grid container spacing={3}>

                    {/* Engineering */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Card className="school-card">

                            <CardMedia
                                component="img"
                                image={engineering}
                                alt="Engineering"
                            />

                            <CardContent>

                                <Typography variant="h3">
                                    Engineering
                                </Typography>

                                <Typography>
                                    Building the future through technology
                                    and innovation.
                                </Typography>

                            </CardContent>

                        </Card>

                    </Grid>

                    {/* Management */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Card className="school-card">

                            <CardMedia
                                component="img"
                                image={management}
                                alt="Management"
                            />

                            <CardContent>

                                <Typography variant="h3">
                                    Management
                                </Typography>

                                <Typography>
                                    Developing future business leaders.
                                </Typography>

                            </CardContent>

                        </Card>

                    </Grid>

                    {/* Sciences */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Card className="school-card">

                            <CardMedia
                                component="img"
                                image={sciences}
                                alt="Sciences"
                            />

                            <CardContent>

                                <Typography variant="h3">
                                    Sciences
                                </Typography>

                                <Typography>
                                    Exploring knowledge through research
                                    and discovery.
                                </Typography>

                            </CardContent>

                        </Card>

                    </Grid>

                    {/* Arts and Humanities */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Card className="school-card">

                            <CardMedia
                                component="img"
                                image={arts}
                                alt="Arts and Humanities"
                            />

                            <CardContent>

                                <Typography variant="h3">
                                    Arts & Humanities
                                </Typography>

                                <Typography>
                                    Encouraging creativity, culture
                                    and critical thinking.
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
                className="home-button"
                sx={{ marginTop: '24px' }}
            >
                Explore Departments
            </Button>

        </Box>
    );
}

export default AcademicSchools;