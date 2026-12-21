import React from 'react';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';

import technical from '../../Assets/Images/About/laboratory.jpg';
import communication from '../../Assets/Images/About/collaboration.jpg';
import personality from '../../Assets/Images/About/classroom.jpg';
import internship from '../../Assets/Images/Homepage/management.png';

function CareerDevelopment() {
    return (
        <Box component="section" id="career-development">

            <Typography variant="h2">
                Career Development
            </Typography>

            <Typography>
                Building skills beyond the academic curriculum.
            </Typography>

            <Container>

                <Grid container spacing={3}>

                    {/* Technical Skills */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Card className="career-card">

                            <CardMedia
                                component="img"
                                image={technical}
                                alt="Technical Learning"
                            />

                            <CardContent>

                                <Typography variant="h3">
                                    Technical Skills
                                </Typography>

                                <Typography>
                                    Practical projects, workshops
                                    and hands-on learning.
                                </Typography>

                            </CardContent>

                        </Card>

                    </Grid>

                    {/* Communication Skills */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Card className="career-card">

                            <CardMedia
                                component="img"
                                image={communication}
                                alt="Communication Skills"
                            />

                            <CardContent>

                                <Typography variant="h3">
                                    Communication Skills
                                </Typography>

                                <Typography>
                                    Presentation, teamwork and
                                    professional communication.
                                </Typography>

                            </CardContent>

                        </Card>

                    </Grid>

                    {/* Personality Development */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Card className="career-card">

                            <CardMedia
                                component="img"
                                image={personality}
                                alt="Personality Development"
                            />

                            <CardContent>

                                <Typography variant="h3">
                                    Personality Development
                                </Typography>

                                <Typography>
                                    Leadership, confidence and
                                    professional behaviour.
                                </Typography>

                            </CardContent>

                        </Card>

                    </Grid>

                    {/* Internship Opportunities */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Card className="career-card">

                            <CardMedia
                                component="img"
                                image={internship}
                                alt="Internship Opportunities"
                            />

                            <CardContent>

                                <Typography variant="h3">
                                    Internship Opportunities
                                </Typography>

                                <Typography>
                                    Exploring practical experience
                                    and industry expectations.
                                </Typography>

                            </CardContent>

                        </Card>

                    </Grid>

                </Grid>

            </Container>

        </Box>
    );
}

export default CareerDevelopment;