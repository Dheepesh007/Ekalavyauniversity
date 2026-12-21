import React from 'react';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

import { Link } from 'react-router-dom';

function CareerPreparation() {
    return (
        <Box component="section" id="career-preparation">

            <Grid
                container
                spacing={3}
                sx={{
                    justifyContent: 'center',
                    alignItems: 'center'
                }}
            >

                {/* Career Preparation Information */}

                <Grid size={{ xs: 12, md: 6 }}>

                    <Box className="preparation-text">

                        <Typography sx={{ color: '#D9B76E' }}>
                            PREPARATION IS POWER
                        </Typography>

                        <Typography variant="h2">
                            Are You Career Ready?
                        </Typography>

                        <Typography>
                            Success begins with the right preparation.
                            Develop your abilities, recognize your strengths
                            and approach every opportunity with confidence.
                        </Typography>

                        <Button
                            component={Link}
                            to="/faculty"
                            variant="contained"
                            className="placement-button"
                        >
                            Meet Our Mentors
                        </Button>

                    </Box>

                </Grid>

                {/* Career Readiness Checklist */}

                <Grid size={{ xs: 12, md: 6 }}>

                    <Box className="career-checklist">

                        <Typography variant="h3">
                            Career Readiness Checklist
                        </Typography>

                        <Typography>
                            <span>◆</span>
                            Prepare a professional resume
                        </Typography>

                        <Typography>
                            <span>◆</span>
                            Strengthen technical knowledge
                        </Typography>

                        <Typography>
                            <span>◆</span>
                            Practise aptitude and reasoning
                        </Typography>

                        <Typography>
                            <span>◆</span>
                            Develop communication skills
                        </Typography>

                        <Typography>
                            <span>◆</span>
                            Attend mock interviews
                        </Typography>

                        <Typography>
                            <span>◆</span>
                            Build a professional portfolio
                        </Typography>

                    </Box>

                </Grid>

            </Grid>

        </Box>
    );
}

export default CareerPreparation;