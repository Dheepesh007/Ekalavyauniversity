import React from 'react';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

import { Link } from 'react-router-dom';

function AcademicGuidance() {
    return (
        <Box component="section" id="department-guidance">

            <Typography variant="h2">
                Find Your Path
            </Typography>

            <Typography>
                Every ambition deserves the right direction.
            </Typography>

            <Container>

                <Grid
                    container
                    spacing={3}
                    sx={{ justifyContent: 'center' }}
                >

                    {/* Explore Programmes */}

                    <Grid size={{ xs: 12, md: 4, lg: 3 }}>

                        <Box className="guide">

                            <Typography component="span">
                                ◆
                            </Typography>

                            <Typography variant="h3">
                                Explore Programmes
                            </Typography>

                            <Typography>
                                Discover academic opportunities
                                that match your interests.
                            </Typography>

                            <Button
                                component={Link}
                                to="/academics"
                                variant="contained"
                                className="department-button"
                            >
                                Academics
                            </Button>

                        </Box>

                    </Grid>

                    {/* Expert Guidance */}

                    <Grid size={{ xs: 12, md: 4, lg: 3 }}>

                        <Box className="guide">

                            <Typography component="span">
                                ◆
                            </Typography>

                            <Typography variant="h3">
                                Expert Guidance
                            </Typography>

                            <Typography>
                                Learn about the mentors who
                                guide your academic journey.
                            </Typography>

                            <Button
                                component={Link}
                                to="/faculty"
                                variant="contained"
                                className="department-button"
                            >
                                Our Faculty
                            </Button>

                        </Box>

                    </Grid>

                    {/* Career Opportunities */}

                    <Grid size={{ xs: 12, md: 4, lg: 3 }}>

                        <Box className="guide">

                            <Typography component="span">
                                ◆
                            </Typography>

                            <Typography variant="h3">
                                Career Opportunities
                            </Typography>

                            <Typography>
                                Prepare for your professional
                                future with confidence.
                            </Typography>

                            <Button
                                component={Link}
                                to="/placements"
                                variant="contained"
                                className="department-button"
                            >
                                Placements
                            </Button>

                        </Box>

                    </Grid>

                </Grid>

            </Container>

        </Box>
    );
}

export default AcademicGuidance;