import React, { useState } from 'react';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';

function ForgotForm() {

    // Email Value

    const [email, setEmail] = useState('');

    // Email Validation Message

    const [emailError, setEmailError] = useState('');

    // Success Message

    const [success, setSuccess] = useState(false);

    function resetPassword(event) {

        event.preventDefault();

        // Regular Expression

        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        const message = 'Reset details collected for demonstration.';

        setSuccess(false);

        // Email Validation

        if (!emailPattern.test(email.trim())) {

            setEmailError(
                'Please enter a valid email address.'
            );

            return;

        } else {

            setEmailError('');
        }

        // Console Output

        console.log('Request: Password Reset');
        console.log('Email format validated');
        console.log(message);

        // Alert Output

        alert(
            'Email: ' + email.trim() +
            '\n\n' + message
        );

        // Success Message

        setSuccess(true);

        // Reset Form

        setEmail('');
    }

    return (
        <Box
            component="form"
            onSubmit={resetPassword}
            noValidate
        >

            {/* Email Address */}

            <Box className="forgot-input">

                <Typography
                    component="label"
                    htmlFor="forgot-email"
                    className="forgot-label"
                >
                    Email Address:
                </Typography>

                <TextField
                    fullWidth
                    required
                    type="email"
                    id="forgot-email"
                    name="email"
                    placeholder="Enter your email"
                    autoComplete="email"

                    value={email}

                    onChange={(event) => {
                        setEmail(event.target.value);
                        setEmailError('');
                        setSuccess(false);
                    }}

                    error={Boolean(emailError)}
                    helperText={emailError}
                />

            </Box>

            {/* Reset Button */}

            <Button
                type="submit"
                variant="contained"
                className="forgot-button"
            >
                Send Reset Link
            </Button>

            {/* Success Message */}

            {success && (

                <Alert
                    severity="success"
                    sx={{ marginTop: '16px' }}
                >
                    Email validated successfully!
                    This is a demonstration. No reset email was sent.
                </Alert>

            )}

        </Box>
    );
}

export default ForgotForm;