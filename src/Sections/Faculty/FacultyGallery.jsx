import React from 'react';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

import { Link } from 'react-router-dom';

import rajinikanth from '../../Assets/Images/Faculty/rajinikanth.jpg';
import chiranjeevi from '../../Assets/Images/Faculty/chiranjeevi.jpg';
import vijay from '../../Assets/Images/Faculty/vijay.jpg';
import balakrishna from '../../Assets/Images/Faculty/balakrishna.jpg';

function FacultyGallery() {
    return (
        <Box component="section" id="faculty-gallery">

            <Typography variant="h2">
                Mentors of Excellence
            </Typography>

            <Typography sx={{ color: '#D9B76E' }}>
                ━━━━ ◆ ━━━━
            </Typography>

            <Typography>
                Dedicated to knowledge, discipline and student success.
            </Typography>

            <Container>

                <Grid
                    container
                    spacing={3}
                    sx={{
                        justifyContent: 'center',
                        marginTop: '16px'
                    }}
                >

                    {/* Faculty Member 1 */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Box className="faculty-member">

                            <Box
                                component="img"
                                src={rajinikanth}
                                alt="Rajinikanth"
                            />

                            <Typography variant="h3">
                                Dr. Rajinikanth
                            </Typography>

                            <Typography className="designation">
                                Professor & Dean
                            </Typography>

                            <Typography>
                                School of Engineering
                            </Typography>

                            <Button
                                component={Link}
                                to="/contact"
                                variant="outlined"
                                className="faculty-button"
                            >
                                Contact
                            </Button>

                        </Box>

                    </Grid>

                    {/* Faculty Member 2 */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Box className="faculty-member">

                            <Box
                                component="img"
                                src={chiranjeevi}
                                alt="Chiranjeevi"
                            />

                            <Typography variant="h3">
                                Dr. Chiranjeevi
                            </Typography>

                            <Typography className="designation">
                                Professor
                            </Typography>

                            <Typography>
                                School of Management
                            </Typography>

                            <Button
                                component={Link}
                                to="/contact"
                                variant="outlined"
                                className="faculty-button"
                            >
                                Contact
                            </Button>

                        </Box>

                    </Grid>

                    {/* Faculty Member 3 */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Box className="faculty-member">

                            <Box
                                component="img"
                                src={vijay}
                                alt="Vijay"
                            />

                            <Typography variant="h3">
                                Dr. Vijay
                            </Typography>

                            <Typography className="designation">
                                Associate Professor
                            </Typography>

                            <Typography>
                                School of Sciences
                            </Typography>

                            <Button
                                component={Link}
                                to="/contact"
                                variant="outlined"
                                className="faculty-button"
                            >
                                Contact
                            </Button>

                        </Box>

                    </Grid>

                    {/* Faculty Member 4 */}

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Box className="faculty-member">

                            <Box
                                component="img"
                                src={balakrishna}
                                alt="Balakrishna"
                            />

                            <Typography variant="h3">
                                Dr. Balakrishna
                            </Typography>

                            <Typography className="designation">
                                Associate Professor
                            </Typography>

                            <Typography>
                                School of Arts & Humanities
                            </Typography>

                            <Button
                                component={Link}
                                to="/contact"
                                variant="outlined"
                                className="faculty-button"
                            >
                                Contact
                            </Button>

                        </Box>

                    </Grid>

                </Grid>

            </Container>

            <Typography className="faculty-note">
                Illustrative faculty profiles for the CMS project.
            </Typography>

        </Box>
    );
}

export default FacultyGallery;