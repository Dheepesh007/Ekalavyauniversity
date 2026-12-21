import React from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

import { Link } from 'react-router-dom';

import logo from '../../Assets/Images/Common/logo.png';

function DepartmentAdmissions() {
    return (
        <Box component="section" id="department-admissions">

            <Container>

                <Stack className="department-admission-layout">

                    <Box className="admission-logo">

                        <Box
                            component="img"
                            src={logo}
                            alt="University Emblem"
                        />

                    </Box>

                    <Box className="department-admission-text">

                        <Typography sx={{ color: '#D9B76E' }}>
                            YOUR FUTURE. YOUR CHOICE.
                        </Typography>

                        <Typography variant="h2">
                            Choose Your Path to Greatness
                        </Typography>

                        <Typography>
                            Discover your passion, strengthen your
                            knowledge and begin your journey towards
                            excellence at Ekalavya University.
                        </Typography>

                        <Button
                            component={Link}
                            to="/signup"
                            variant="contained"
                            className="department-button"
                        >
                            Join Ekalavya &rarr;
                        </Button>

                        <Button
                            component={Link}
                            to="/contact"
                            variant="contained"
                            className="department-button"
                        >
                            Get Guidance
                        </Button>

                    </Box>

                </Stack>

            </Container>

        </Box>
    );
}

export default DepartmentAdmissions;