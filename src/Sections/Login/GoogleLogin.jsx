import React from 'react';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

function GoogleLogin() {

    function googleLogin() {

        console.log('Google Login button clicked');

        alert('Google Login is not connected yet.');
    }

    return (
        <Box className="google-login">

            <Typography variant="h4">
                or continue with
            </Typography>

            <Button
                type="button"
                variant="outlined"
                fullWidth
                className="google-button"
                onClick={googleLogin}
            >
                Continue with Google
            </Button>

        </Box>
    );
}

export default GoogleLogin;