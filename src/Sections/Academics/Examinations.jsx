import React from 'react';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';

function Examinations() {
    return (
        <Box component="section" id="examinations">

            <Typography variant="h2">
                Examinations & Assessment
            </Typography>

            <Typography>
                Evaluating knowledge, understanding
                and practical ability.
            </Typography>

            <Container>

                <Grid container spacing={3}>

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Box className="stage">

                            <Typography component="span">
                                01
                            </Typography>

                            <Typography variant="h3">
                                Internal Assessments
                            </Typography>

                            <Typography>
                                Continuous evaluation of
                                academic progress.
                            </Typography>

                        </Box>

                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Box className="stage">

                            <Typography component="span">
                                02
                            </Typography>

                            <Typography variant="h3">
                                Semester Examinations
                            </Typography>

                            <Typography>
                                Assessment of subject knowledge
                                and understanding.
                            </Typography>

                        </Box>

                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Box className="stage">

                            <Typography component="span">
                                03
                            </Typography>

                            <Typography variant="h3">
                                Practical Examinations
                            </Typography>

                            <Typography>
                                Application of theoretical
                                knowledge and skills.
                            </Typography>

                        </Box>

                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Box className="stage">

                            <Typography component="span">
                                04
                            </Typography>

                            <Typography variant="h3">
                                Project Evaluations
                            </Typography>

                            <Typography>
                                Demonstrating creativity,
                                research and problem-solving.
                            </Typography>

                        </Box>

                    </Grid>

                </Grid>

            </Container>

        </Box>
    );
}

export default Examinations;