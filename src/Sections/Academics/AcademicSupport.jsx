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

import library from '../../Assets/Images/About/library.jpg';
import faculty from '../../Assets/Images/Academics/faculty-mentoring.jpg';
import research from '../../Assets/Images/Academics/research-guidance.jpg';

function AcademicSupport() {
    return (
        <Box component="section" id="academic-support">

            <Typography variant="h2">
                Academic Support
            </Typography>

            <Typography>
                Guidance at every step of your academic journey.
            </Typography>

            <Container>

                <Grid
                    container
                    spacing={3}
                    sx={{ justifyContent: 'center' }}
                >

                    {/* Library Resources */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Card className="academic-card">

                            <CardMedia
                                component="img"
                                image={library}
                                alt="Library"
                            />

                            <CardContent>

                                <Typography variant="h3">
                                    Library Resources
                                </Typography>

                                <Typography>
                                    Books, academic materials
                                    and study spaces.
                                </Typography>

                            </CardContent>

                        </Card>

                    </Grid>

                    {/* Faculty Mentoring */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Card className="academic-card">

                            <CardMedia
                                component="img"
                                image={faculty}
                                alt="Faculty Mentoring"
                            />

                            <CardContent>

                                <Typography variant="h3">
                                    Faculty Mentoring
                                </Typography>

                                <Typography>
                                    Academic counselling and
                                    personalized guidance.
                                </Typography>

                            </CardContent>

                        </Card>

                    </Grid>

                    {/* Research Guidance */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Card className="academic-card">

                            <CardMedia
                                component="img"
                                image={research}
                                alt="Research Guidance"
                            />

                            <CardContent>

                                <Typography variant="h3">
                                    Research Guidance
                                </Typography>

                                <Typography>
                                    Supporting students in research
                                    and academic projects.
                                </Typography>

                            </CardContent>

                        </Card>

                    </Grid>

                </Grid>

            </Container>

            <Button
                component={Link}
                to="/faculty"
                variant="contained"
                className="academic-button"
                sx={{ marginTop: '24px' }}
            >
                Meet Our Faculty &rarr;
            </Button>

        </Box>
    );
}

export default AcademicSupport;