import React from 'react';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';

function RecruitmentProcess() {
    return (
        <Box component="section" id="recruitment-process">

            <Typography variant="h2">
                The Path to Success
            </Typography>

            <Typography>
                Every achievement begins with preparation.
            </Typography>

            <Container>

                <Grid container spacing={3}>

                    {/* Registration */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Box className="placement-step">

                            <Typography component="span">
                                01
                            </Typography>

                            <Typography variant="h3">
                                Registration
                            </Typography>

                            <Typography>
                                Register with the placement
                                support team.
                            </Typography>

                        </Box>

                    </Grid>

                    {/* Skill Development */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Box className="placement-step">

                            <Typography component="span">
                                02
                            </Typography>

                            <Typography variant="h3">
                                Skill Development
                            </Typography>

                            <Typography>
                                Strengthen technical and
                                problem-solving skills.
                            </Typography>

                        </Box>

                    </Grid>

                    {/* Interview Preparation */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Box className="placement-step">

                            <Typography component="span">
                                03
                            </Typography>

                            <Typography variant="h3">
                                Interview Preparation
                            </Typography>

                            <Typography>
                                Mock interviews, aptitude tests
                                and group discussions.
                            </Typography>

                        </Box>

                    </Grid>

                    {/* Recruitment */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Box className="placement-step">

                            <Typography component="span">
                                04
                            </Typography>

                            <Typography variant="h3">
                                Recruitment
                            </Typography>

                            <Typography>
                                Participate in recruitment
                                and selection activities.
                            </Typography>

                        </Box>

                    </Grid>

                </Grid>

            </Container>

        </Box>
    );
}

export default RecruitmentProcess;