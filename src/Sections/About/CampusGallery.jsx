import React from 'react';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import campus from '../../Assets/Images/About/infrastructure.jpg';
import library from '../../Assets/Images/About/library.jpg';
import laboratory from '../../Assets/Images/About/laboratory.jpg';
import classroom from '../../Assets/Images/About/classroom.jpg';
import collaboration from '../../Assets/Images/About/collaboration.jpg';

function CampusGallery() {
    return (
        <Box component="section" id="campus">

            <Typography variant="h2">
                Life Within Our Campus
            </Typography>

            <Typography>
                Discover the spaces that inspire learning
                and collaboration.
            </Typography>

            <Container sx={{ marginTop: '24px' }}>

                <Grid container spacing={2}>

                    <Grid size={{ xs: 12, md: 8 }}>

                        <Box
                            className="campus-photo"
                            sx={{
                                backgroundImage: `url(${campus})`
                            }}
                        >

                            <Typography variant="h3">
                                University Campus
                            </Typography>

                        </Box>

                    </Grid>

                    <Grid size={{ xs: 12, md: 4 }}>

                        <Box
                            className="campus-photo"
                            sx={{
                                backgroundImage: `url(${library})`
                            }}
                        >

                            <Typography variant="h3">
                                Central Library
                            </Typography>

                        </Box>

                    </Grid>

                    <Grid size={{ xs: 12, md: 4 }}>

                        <Box
                            className="campus-photo"
                            sx={{
                                backgroundImage: `url(${laboratory})`
                            }}
                        >

                            <Typography variant="h3">
                                Research Laboratories
                            </Typography>

                        </Box>

                    </Grid>

                    <Grid size={{ xs: 12, md: 4 }}>

                        <Box
                            className="campus-photo"
                            sx={{
                                backgroundImage: `url(${classroom})`
                            }}
                        >

                            <Typography variant="h3">
                                Lecture Classrooms
                            </Typography>

                        </Box>

                    </Grid>

                    <Grid size={{ xs: 12, md: 4 }}>

                        <Box
                            className="campus-photo"
                            sx={{
                                backgroundImage: `url(${collaboration})`
                            }}
                        >

                            <Typography variant="h3">
                                Student Collaboration Spaces
                            </Typography>

                        </Box>

                    </Grid>

                </Grid>

            </Container>

        </Box>
    );
}

export default CampusGallery;