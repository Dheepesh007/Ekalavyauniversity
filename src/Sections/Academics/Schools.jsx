import React from 'react';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';

import engineering from '../../Assets/Images/Homepage/engineering.png';
import management from '../../Assets/Images/Homepage/management.png';
import sciences from '../../Assets/Images/Homepage/sciences.png';
import arts from '../../Assets/Images/Homepage/arts-humanities.png';

function Schools() {
    return (
        <Box component="section" id="academic-schools">

            <Typography variant="h2">
                Our Academic Schools
            </Typography>

            <Typography className="symbol">
                ━━━━ ◆ ━━━━
            </Typography>

            <Container>

                <Grid container spacing={3}>

                    {/* Engineering */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Card className="academic-card">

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
                                    Technology, innovation and
                                    practical problem-solving.
                                </Typography>

                            </CardContent>

                        </Card>

                    </Grid>

                    {/* Management */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Card className="academic-card">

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
                                    Business, entrepreneurship
                                    and leadership.
                                </Typography>

                            </CardContent>

                        </Card>

                    </Grid>

                    {/* Sciences */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Card className="academic-card">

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
                                    Scientific research, experimentation
                                    and discovery.
                                </Typography>

                            </CardContent>

                        </Card>

                    </Grid>

                    {/* Arts and Humanities */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Card className="academic-card">

                            <CardMedia
                                component="img"
                                image={arts}
                                alt="Arts"
                            />

                            <CardContent>

                                <Typography variant="h3">
                                    Arts & Humanities
                                </Typography>

                                <Typography>
                                    Creativity, culture, communication
                                    and literature.
                                </Typography>

                            </CardContent>

                        </Card>

                    </Grid>

                </Grid>

            </Container>

        </Box>
    );
}

export default Schools;