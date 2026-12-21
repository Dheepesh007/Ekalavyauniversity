import React from 'react';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';

import { Link } from 'react-router-dom';

function SignupLogin() {
    return (
        <Box className="signup-login">

            <Divider
                sx={{
                    borderColor: '#B08D45',
                    marginBottom: '16px'
                }}
            />

            <Typography>
                Already have an account?
            </Typography>

            <Button
                component={Link}
                to="/login"
                variant="outlined"
                fullWidth
                className="existing-login-button"
            >
                Log In to Your Account &rarr;
            </Button>

        </Box>
    );
}

export default SignupLogin;