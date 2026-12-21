import React from 'react';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

import { Link } from 'react-router-dom';

function WhyChoose() {
    return (
        <Box component="section" id="why-choose">

            <Container>

                <Grid
                    container
                    spacing={5}
                    sx={{
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                >

                    <Grid size={{ xs: 12, md: 5, lg: 4 }}>

                        <Box
                            sx={{
                                textAlign: {
                                    xs: 'center',
                                    md: 'left'
                                }
                            }}
                        >

                            <Typography>
                                THE EKALAVYA DIFFERENCE
                            </Typography>

                            <Typography variant="h2">
                                More Than an Education
                            </Typography>

                            <Typography>
                                Education is not simply about earning
                                a degree. It is about discovering
                                your potential, developing character
                                and preparing for the future.
                            </Typography>

                            <Button
                                component={Link}
                                to="/faculty"
                                variant="contained"
                                className="about-button"
                            >
                                Meet Our Faculty
                            </Button>

                        </Box>

                    </Grid>

                    <Grid size={{ xs: 12, md: 6, lg: 5 }}>

                        <Box className="reasons">

                            <Box>

                                <Typography variant="h3">
                                    01. Student Centred Learning
                                </Typography>

                                <Typography>
                                    Personalized guidance and supportive
                                    learning.
                                </Typography>

                            </Box>

                            <Box>

                                <Typography variant="h3">
                                    02. Experienced Faculty
                                </Typography>

                                <Typography>
                                    Dedicated educators and academic
                                    mentors.
                                </Typography>

                            </Box>

                            <Box>

                                <Typography variant="h3">
                                    03. Modern Infrastructure
                                </Typography>

                                <Typography>
                                    Libraries, laboratories and
                                    collaborative spaces.
                                </Typography>

                            </Box>

                            <Box>

                                <Typography variant="h3">
                                    04. Career Development
                                </Typography>

                                <Typography>
                                    Professional skills and placement
                                    guidance.
                                </Typography>

                            </Box>

                        </Box>

                    </Grid>

                </Grid>

            </Container>

        </Box>
    );
}

export default WhyChoose;