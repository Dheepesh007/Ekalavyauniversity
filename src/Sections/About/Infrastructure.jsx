import React from 'react';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import campus from '../../Assets/Images/About/infrastructure.jpg';

function Infrastructure() {
    return (
        <Box component="section" id="infrastructure">

            <Container>

                <Grid
                    container
                    spacing={3}
                    sx={{
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                >

                    <Grid size={{ xs: 12, md: 6, lg: 5 }}>

                        <Box
                            component="img"
                            src={campus}
                            alt="University Campus"
                        />

                    </Grid>

                    <Grid size={{ xs: 12, md: 6, lg: 5 }}>

                        <Box
                            sx={{
                                textAlign: {
                                    xs: 'center',
                                    md: 'left'
                                }
                            }}
                        >

                            <Typography sx={{ color: '#D9B76E' }}>
                                A PLACE TO GROW
                            </Typography>

                            <Typography variant="h2">
                                Where Heritage Meets Modern Education
                            </Typography>

                            <Typography>
                                Our campus brings together classical
                                architectural beauty and contemporary
                                learning environments.
                            </Typography>

                            <Typography>
                                From peaceful study spaces to practical
                                learning facilities, every environment
                                encourages growth.
                            </Typography>

                        </Box>

                    </Grid>

                </Grid>

            </Container>

        </Box>
    );
}

export default Infrastructure;