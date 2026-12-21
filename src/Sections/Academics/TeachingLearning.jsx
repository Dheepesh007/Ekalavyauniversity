import React from 'react';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';

import classroom from '../../Assets/Images/About/classroom.jpg';
import laboratory from '../../Assets/Images/About/laboratory.jpg';
import research from '../../Assets/Images/About/collaboration.jpg';
import industry from '../../Assets/Images/Academics/industry-exposure.jpg';

function TeachingLearning() {
    return (
        <Box component="section" id="teaching-learning">

            <Typography variant="h2">
                Teaching & Learning
            </Typography>

            <Typography>
                Beyond textbooks. Beyond classrooms.
            </Typography>

            <Container>

                <Grid container spacing={3}>

                    {/* Classroom Learning */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Card className="academic-card">

                            <CardMedia
                                component="img"
                                image={classroom}
                                alt="Classroom"
                            />

                            <CardContent>

                                <Typography variant="h3">
                                    Classroom Learning
                                </Typography>

                                <Typography>
                                    Interactive lectures and
                                    conceptual understanding.
                                </Typography>

                            </CardContent>

                        </Card>

                    </Grid>

                    {/* Practical Learning */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Card className="academic-card">

                            <CardMedia
                                component="img"
                                image={laboratory}
                                alt="Laboratory"
                            />

                            <CardContent>

                                <Typography variant="h3">
                                    Practical Learning
                                </Typography>

                                <Typography>
                                    Hands-on experience and
                                    laboratory activities.
                                </Typography>

                            </CardContent>

                        </Card>

                    </Grid>

                    {/* Research and Innovation */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Card className="academic-card">

                            <CardMedia
                                component="img"
                                image={research}
                                alt="Research"
                            />

                            <CardContent>

                                <Typography variant="h3">
                                    Research & Innovation
                                </Typography>

                                <Typography>
                                    Encouraging creativity,
                                    teamwork and discovery.
                                </Typography>

                            </CardContent>

                        </Card>

                    </Grid>

                    {/* Industry Exposure */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Card className="academic-card">

                            <CardMedia
                                component="img"
                                image={industry}
                                alt="Industry Exposure"
                            />

                            <CardContent>

                                <Typography variant="h3">
                                    Industry Exposure
                                </Typography>

                                <Typography>
                                    Professional development through
                                    workshops and industry interaction.
                                </Typography>

                            </CardContent>

                        </Card>

                    </Grid>

                </Grid>

            </Container>

        </Box>
    );
}

export default TeachingLearning;