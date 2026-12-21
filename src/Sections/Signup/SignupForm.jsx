import React, { useState } from 'react';

import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import Alert from '@mui/material/Alert';

import { Link as RouterLink } from 'react-router-dom';

function SignupForm() {

    // Input Values

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [terms, setTerms] = useState(false);

    // Validation Messages

    const [nameError, setNameError] = useState('');
    const [emailError, setEmailError] = useState('');
    const [phoneError, setPhoneError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [confirmError, setConfirmError] = useState('');
    const [termsError, setTermsError] = useState('');

    // Success Message

    const [success, setSuccess] = useState(false);

    function signupData(event) {

        event.preventDefault();

        // Regular Expressions

        var namePattern = /^[A-Za-z ]+$/;

        var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        let phonePattern = /^[6-9][0-9]{9}$/;

        let passwordPattern =
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/;

        var valid = true;

        setSuccess(false);

        // Full Name Validation

        if (!namePattern.test(name.trim())) {

            setNameError(
                'Please enter a valid name using letters only.'
            );

            valid = false;

        } else {

            setNameError('');
        }

        // Email Validation

        if (!emailPattern.test(email.trim())) {

            setEmailError(
                'Please enter a valid email address.'
            );

            valid = false;

        } else {

            setEmailError('');
        }

        // Indian Mobile Number Validation

        if (!phonePattern.test(phone)) {

            setPhoneError(
                'Enter a valid 10-digit Indian mobile number starting with 6, 7, 8 or 9.'
            );

            valid = false;

        } else {

            setPhoneError('');
        }

        // Password Validation

        if (!passwordPattern.test(password)) {

            setPasswordError(
                'Password must contain at least 8 characters, including uppercase, lowercase, number and special character (!@#$%^&*).'
            );

            valid = false;

        } else {

            setPasswordError('');
        }

        // Confirm Password Validation

        if (password !== confirmPassword || confirmPassword === '') {

            setConfirmError(
                'Please confirm your password. Both passwords must match.'
            );

            valid = false;

        } else {

            setConfirmError('');
        }

        // Terms and Conditions Validation

        if (terms === false) {

            setTermsError(
                'You must accept the terms and conditions.'
            );

            valid = false;

        } else {

            setTermsError('');
        }

        if (valid === false) {
            return;
        }

        // Console Output

        console.log('Registration Form Details');
        console.log('Full name validated');
        console.log('Email validated');
        console.log('Mobile number validated');
        console.log('Passwords matched');
        console.log('Terms Accepted: ' + terms);

        // Alert Output

        alert(
            'Full Name: ' + name.trim() +
            '\nEmail: ' + email.trim() +
            '\nPhone Number: +91 ' + phone +
            '\nTerms Accepted: ' + terms +
            '\n\nRegistration details collected for demonstration.'
        );

        // Success Message

        setSuccess(true);

        // Reset Form

        setName('');
        setEmail('');
        setPhone('');
        setPassword('');
        setConfirmPassword('');
        setTerms(false);
    }

    return (
        <Box
            component="form"
            onSubmit={signupData}
            noValidate
        >

            {/* Full Name */}

            <TextField
                fullWidth
                required
                type="text"
                name="fullname"
                placeholder="Full Name"
                autoComplete="name"
                className="signup-input"

                value={name}

                onChange={(event) => {
                    setName(event.target.value);
                    setNameError('');
                    setSuccess(false);
                }}

                error={Boolean(nameError)}
                helperText={nameError}

                slotProps={{
                    htmlInput: {
                        'aria-label': 'Full Name'
                    }
                }}
            />

            {/* Email Address */}

            <TextField
                fullWidth
                required
                type="email"
                name="email"
                placeholder="Email Address"
                autoComplete="email"
                className="signup-input"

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

            {/* Indian Mobile Number */}

            <Box className="signup-phone-group">

                <Box className="signup-country-code">
                    +91
                </Box>

                <TextField
                    fullWidth
                    required
                    type="tel"
                    name="phone"
                    placeholder="Mobile Number"
                    autoComplete="tel-national"

                    value={phone}

                    onChange={(event) => {
                        setPhone(event.target.value);
                        setPhoneError('');
                        setSuccess(false);
                    }}

                    error={Boolean(phoneError)}
                    helperText={phoneError}

                    slotProps={{
                        htmlInput: {
                            maxLength: 10,
                            inputMode: 'numeric',
                            'aria-label': 'Indian Mobile Number'
                        }
                    }}
                />

            </Box>

            {/* Password */}

            <TextField
                fullWidth
                required
                type="password"
                name="password"
                placeholder="Password"
                autoComplete="new-password"
                className="signup-input"

                value={password}

                onChange={(event) => {
                    setPassword(event.target.value);
                    setPasswordError('');
                    setConfirmError('');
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

            {/* Confirm Password */}

            <TextField
                fullWidth
                required
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                autoComplete="new-password"
                className="signup-input"

                value={confirmPassword}

                onChange={(event) => {
                    setConfirmPassword(event.target.value);
                    setConfirmError('');
                    setSuccess(false);
                }}

                error={Boolean(confirmError)}
                helperText={confirmError}

                slotProps={{
                    htmlInput: {
                        'aria-label': 'Confirm Password'
                    }
                }}
            />

            {/* Terms and Conditions */}

            <Box className="signup-terms">

                <Checkbox
                    id="signup-terms-checkbox"
                    required
                    checked={terms}

                    onChange={(event) => {
                        setTerms(event.target.checked);
                        setTermsError('');
                        setSuccess(false);
                    }}

                    slotProps={{
                        input: {
                            'aria-describedby': 'signup-terms-error'
                        }
                    }}
                />

                <Typography component="div">

                    <label htmlFor="signup-terms-checkbox">
                        I agree to the
                    </label>

                    {' '}

                    <Link
                        component={RouterLink}
                        to="/terms"
                        underline="none"
                    >
                        Terms & Conditions
                    </Link>

                    {' '}and{' '}

                    <Link
                        component={RouterLink}
                        to="/privacy"
                        underline="none"
                    >
                        Privacy Policy
                    </Link>

                </Typography>

            </Box>

            {/* Terms Validation Message */}

            <Typography
                id="signup-terms-error"
                className="signup-terms-error"
                role="alert"
            >
                {termsError}
            </Typography>

            {/* Create Account Button */}

            <Button
                type="submit"
                variant="contained"
                fullWidth
                className="signup-button"
            >
                Create Account &rarr;
            </Button>

            {/* Success Message */}

            {success && (

                <Alert
                    severity="success"
                    sx={{ marginTop: '16px' }}
                >
                    Registration details validated successfully!
                    This is a demonstration.
                </Alert>

            )}

        </Box>
    );
}

export default SignupForm;