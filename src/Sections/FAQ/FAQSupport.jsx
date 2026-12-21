import React from 'react';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Link from '@mui/material/Link';

import { Link as RouterLink } from 'react-router-dom';

function FAQSupport() {
    return (
        <Box component="section" id="faq-support">

            <Grid
                container
                spacing={3}
                sx={{
                    alignItems: 'center',
                    justifyContent: 'space-between'
                }}
            >

                {/* Support Information */}

                <Grid size={{ xs: 12, md: 7 }}>

                    <Box className="faq-support-text">

                        <Typography sx={{ color: '#D9B76E' }}>
                            WE ARE HERE TO HELP
                        </Typography>

                        <Typography variant="h2">
                            Still Have Questions?
                        </Typography>

                        <Typography>
                            Couldn't find the answer you were looking for?
                            Connect with our university support team
                            for further assistance.
                        </Typography>

                        <Button
                            component={RouterLink}
                            to="/contact"
                            variant="contained"
                            className="faq-button"
                        >
                            Contact Support &rarr;
                        </Button>

                    </Box>

                </Grid>

                {/* Support Links */}

                <Grid size={{ xs: 12, md: 5 }}>

                    <Box className="faq-support-links">

                        <Typography variant="h3">
                            Reach Our Support Team
                        </Typography>

                        <Typography>
                            Monday - Saturday
                        </Typography>

                        <Typography>
                            9:00 AM - 5:00 PM
                        </Typography>

                        <Typography>

                            Phone: {' '}

                            <Link
                                href="tel:+918885145893"
                                underline="none"
                            >
                                +91 8885145893
                            </Link>

                        </Typography>

                        <Typography>

                            <Link
                                component={RouterLink}
                                to="/forgot-password"
                                underline="none"
                            >
                                Forgot Password &rarr;
                            </Link>

                        </Typography>

                        <Typography>

                            <Link
                                component={RouterLink}
                                to="/login"
                                underline="none"
                            >
                                Student Login &rarr;
                            </Link>

                        </Typography>

                    </Box>

                </Grid>

            </Grid>

        </Box>
    );
}

export default FAQSupport;