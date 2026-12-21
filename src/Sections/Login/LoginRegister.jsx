import React from 'react';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';

import { Link } from 'react-router-dom';

function LoginRegister() {
    return (
        <Box className="login-register">

            <Divider
                sx={{
                    borderColor: '#B08D45',
                    marginBottom: '10px'
                }}
            />

            <Typography>
                New to Ekalavya University?
            </Typography>

            <Button
                component={Link}
                to="/signup"
                variant="outlined"
                fullWidth
                className="register-button"
            >
                Create an Account &rarr;
            </Button>

        </Box>
    );
}

export default LoginRegister;