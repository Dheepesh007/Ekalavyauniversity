import React from 'react';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import Divider from '@mui/material/Divider';

import { Link as RouterLink } from 'react-router-dom';

function Footer() {
    return (
        <Box
            component="footer"
            sx={{
                background: 'linear-gradient(#21090D, #100806)',
                color: '#F3E9D5',
                padding: {
                    xs: '25px 20px 15px',
                    md: '35px 7% 15px'
                },
                borderTop: '5px double #B08D45',
                textAlign: 'left',

                '& .MuiLink-root': {
                    color: '#D9B76E',
                    textDecoration: 'none',
                    display: 'inline-block',
                    margin: '6px 0',
                    transition: '0.3s',
                    overflowWrap: 'anywhere',
                    maxWidth: '100%'
                },

                '& .MuiLink-root:hover': {
                    color: 'white',
                    transform: 'translateX(4px)'
                }
            }}
        >

            <Grid container spacing={4}>

                {/* University Information */}

                <Grid size={{ xs: 12, md: 4 }}>

                    <Typography
                        variant="h6"
                        sx={{
                            color: '#D9B76E',
                            fontSize: { xs: '18px', md: '21px' }
                        }}
                    >
                        EKALAVYA UNIVERSITY
                    </Typography>

                    <Divider
                        sx={{
                            backgroundColor: '#B08D45',
                            margin: '12px 0'
                        }}
                    />

                    <Typography sx={{ marginBottom: '15px' }}>
                        Where Dedication Becomes Excellence
                    </Typography>

                    <Typography sx={{ marginBottom: '20px' }}>
                        Inspiring knowledge, discipline and leadership
                        for generations to come.
                    </Typography>

                    <Typography
                        variant="h6"
                        sx={{
                            color: '#D9B76E',
                            fontSize: { xs: '18px', md: '21px' }
                        }}
                    >
                        Policies
                    </Typography>

                    <Divider
                        sx={{
                            backgroundColor: '#B08D45',
                            margin: '12px 0'
                        }}
                    />

                    <Link component={RouterLink} to="/privacy">
                        Privacy Policy
                    </Link>

                    <br />

                    <Link component={RouterLink} to="/terms">
                        Terms & Conditions
                    </Link>

                </Grid>

                {/* Quick Links */}

                <Grid size={{ xs: 12, md: 4 }}>

                    <Typography
                        variant="h6"
                        sx={{
                            color: '#D9B76E',
                            fontSize: { xs: '18px', md: '21px' }
                        }}
                    >
                        Quick Links
                    </Typography>

                    <Divider
                        sx={{
                            backgroundColor: '#B08D45',
                            margin: '12px 0'
                        }}
                    />

                    <Link component={RouterLink} to="/about">
                        About Us
                    </Link>

                    <br />

                    <Link component={RouterLink} to="/academics">
                        Academics
                    </Link>

                    <br />

                    <Link component={RouterLink} to="/departments">
                        Departments
                    </Link>

                    <br />

                    <Link component={RouterLink} to="/placements">
                        Placements
                    </Link>

                    <br />

                    <Link component={RouterLink} to="/faculty">
                        Faculty
                    </Link>

                    <br />

                    <Link component={RouterLink} to="/faq">
                        FAQ
                    </Link>

                    <br />

                    <Link component={RouterLink} to="/contact">
                        Contact Us
                    </Link>

                </Grid>

                {/* Campus Information */}

                <Grid size={{ xs: 12, md: 4 }}>

                    <Typography
                        variant="h6"
                        sx={{
                            color: '#D9B76E',
                            fontSize: { xs: '18px', md: '21px' }
                        }}
                    >
                        Visit Our Campus
                    </Typography>

                    <Divider
                        sx={{
                            backgroundColor: '#B08D45',
                            margin: '12px 0'
                        }}
                    />

                    <Typography sx={{ marginBottom: '15px' }}>
                        Ekalavya University
                        <br />
                        Bengaluru, Karnataka
                        <br />
                        India - 560100
                    </Typography>

                    <Typography>
                        Phone:
                    </Typography>

                    <Link href="tel:+918885145893">
                        +91 8885145893
                    </Link>

                    <Typography sx={{ marginTop: '15px' }}>
                        Email:
                    </Typography>

                    <Link href="mailto:info@ekalavyauniversity.edu.in">
                        info@ekalavyauniversity.edu.in
                    </Link>

                    <br />

                    <Link
                        href="https://www.google.com/maps/search/?api=1&query=Bengaluru+Karnataka+560100"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        View Location &rarr;
                    </Link>

                </Grid>

            </Grid>

            {/* Copyright */}

            <Divider
                sx={{
                    backgroundColor: '#B08D45',
                    marginTop: '25px',
                    marginBottom: '15px'
                }}
            />

            <Typography
                sx={{
                    textAlign: 'center',
                    fontSize: { xs: '12px', md: '14px' }
                }}
            >
                © 2026 Ekalavya University. All Rights Reserved.
            </Typography>

        </Box>
    );
}

export default Footer;