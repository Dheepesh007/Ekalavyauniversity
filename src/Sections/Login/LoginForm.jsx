import React, { useState } from 'react';

import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import Link from '@mui/material/Link';
import Alert from '@mui/material/Alert';

import { Link as RouterLink } from 'react-router-dom';

function LoginForm() {

    // Input Values

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [remember, setRemember] = useState(false);

    // Validation Messages

    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');

    // Success Message

    const [success, setSuccess] = useState(false);

    function loginData(event) {

        event.preventDefault();

        // Regular Expressions

        var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        let passwordPattern = /^.{6,}$/;

        var valid = true;

        setSuccess(false);

        // Email Validation

        if (!emailPattern.test(email.trim())) {

            setEmailError(
                'Please enter a valid email address.'
            );

            valid = false;

        } else {

            setEmailError('');
        }

        // Password Validation

        if (!passwordPattern.test(password)) {

            setPasswordError(
                'Password must contain at least 6 characters.'
            );

            valid = false;

        } else {

            setPasswordError('');
        }

        if (valid === false) {
            return;
        }

        // Console Output

        console.log('Login Form Details');
        console.log('Email format validated');
        console.log('Password entered');
        console.log('Remember Me: ' + remember);

        // Alert Output

        alert(
            'Email: ' + email.trim() +
            '\nRemember Me: ' + remember +
            '\n\nLogin details collected for demonstration.'
        );

        // Success Message

        setSuccess(true);

        // Reset Form

        setEmail('');
        setPassword('');
        setRemember(false);
    }

    return (
        <Box
            component="form"
            onSubmit={loginData}
            noValidate
        >

            {/* Email Address */}

            <TextField
                fullWidth
                required
                type="email"
                name="email"
                placeholder="Email Address"
                autoComplete="email"
                className="login-input"

                value={email}

                onChange={(event) => {
                    setEmail(event.target.value);
                    setEmailError('');
                    setSuccess(false);
                }}

                error={Boolean(emailError)}
                helperText={emailError}

                slotProps={{
                    htmlInput: {
                        'aria-label': 'Email Address'
                    }
                }}
            />

            {/* Password */}

            <TextField
                fullWidth
                required
                type="password"
                name="password"
                placeholder="Password"
                autoComplete="current-password"
                className="login-input"

                value={password}

                onChange={(event) => {
                    setPassword(event.target.value);
                    setPasswordError('');
                    setSuccess(false);
                }}

                error={Boolean(passwordError)}
                helperText={passwordError}

                slotProps={{
                    htmlInput: {
                        'aria-label': 'Password'
                    }
                }}
            />

            {/* Remember Me and Forgot Password */}

            <Box className="login-options">

                <FormControlLabel

                    control={
                        <Checkbox
                            checked={remember}

                            onChange={(event) => {
                                setRemember(event.target.checked);
                                setSuccess(false);
                            }}
                        />
                    }

                    label="Remember Me"

                />

                <Link
                    component={RouterLink}
                    to="/forgot-password"
                    underline="none"
                >
                    Forgot Password?
                </Link>

            </Box>

            {/* Login Button */}

            <Button
                type="submit"
                variant="contained"
                fullWidth
                className="login-button"
            >
                Log In &rarr;
            </Button>

            {/* Success Message */}

            {success && (

                <Alert
                    severity="success"
                    sx={{ marginTop: '16px' }}
                >
                    Validation successful!
                    Login details collected for demonstration.
                </Alert>

            )}

        </Box>
    );
}

export default LoginForm;