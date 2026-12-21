import React, { useState } from 'react';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Checkbox from '@mui/material/Checkbox';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
import Link from '@mui/material/Link';

import { Link as RouterLink } from 'react-router-dom';

function ContactForm() {

    // Input Values

    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [user, setUser] = useState('');
    const [category, setCategory] = useState('');
    const [subject, setSubject] = useState('');
    const [message, setMessage] = useState('');
    const [privacy, setPrivacy] = useState(false);

    // Validation Messages

    const [nameError, setNameError] = useState('');
    const [phoneError, setPhoneError] = useState('');
    const [emailError, setEmailError] = useState('');
    const [userError, setUserError] = useState('');
    const [categoryError, setCategoryError] = useState('');
    const [subjectError, setSubjectError] = useState('');
    const [messageError, setMessageError] = useState('');
    const [privacyError, setPrivacyError] = useState('');

    // Success Message

    const [success, setSuccess] = useState(false);

    function contactData(event) {

        event.preventDefault();

        // Regular Expressions

        var namePattern = /^[A-Za-z ]+$/;

        let phonePattern = /^[6-9][0-9]{9}$/;

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

        // Mobile Number Validation

        if (!phonePattern.test(phone)) {

            setPhoneError(
                'Enter a valid 10-digit Indian mobile number starting with 6, 7, 8 or 9.'
            );

            valid = false;

        } else {

            setPhoneError('');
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

        // User Category Validation

        if (user === '') {

            setUserError(
                'Please select your category.'
            );

            valid = false;

        } else {

            setUserError('');
        }

        // Enquiry Category Validation

        if (category === '') {

            setCategoryError(
                'Please select an enquiry category.'
            );

            valid = false;

        } else {

            setCategoryError('');
        }

        // Subject Validation

        if (subject.trim() === '') {

            setSubjectError(
                'Please enter the subject.'
            );

            valid = false;

        } else {

            setSubjectError('');
        }

        // Message Validation

        if (message.trim() === '') {

            setMessageError(
                'Please enter your message.'
            );

            valid = false;

        } else {

            setMessageError('');
        }

        // Privacy Policy Validation

        if (privacy === false) {

            setPrivacyError(
                'You must accept the Privacy Policy.'
            );

            valid = false;

        } else {

            setPrivacyError('');
        }

        if (valid === false) {
            return;
        }

        // Console Output

        console.log('Contact form validated successfully');
        console.log('User Type: ' + user);
        console.log('Enquiry Category: ' + category);
        console.log('Privacy Accepted: ' + privacy);

        // Alert Output

        alert(
            'Full Name: ' + name.trim() +
            '\nMobile Number: +91 ' + phone +
            '\nEmail: ' + email.trim() +
            '\nUser Type: ' + user +
            '\nEnquiry Category: ' + category +
            '\nSubject: ' + subject.trim() +
            '\nMessage: ' + message.trim() +
            '\nPrivacy Accepted: ' + privacy +
            '\n\nContact details collected for demonstration.'
        );

        // Success Message

        setSuccess(true);

        // Reset Form

        setName('');
        setPhone('');
        setEmail('');
        setUser('');
        setCategory('');
        setSubject('');
        setMessage('');
        setPrivacy(false);
    }

    return (
        <Card className="contact-card" elevation={0}>

            <CardContent>

                <Typography variant="h3">
                    Send Us a Message
                </Typography>

                <Typography>
                    Please provide your details to help us
                    understand your enquiry.
                </Typography>

                <Box
                    component="form"
                    onSubmit={contactData}
                    noValidate
                >

                    <Grid container spacing={2}>

                        {/* Full Name */}

                        <Grid size={{ xs: 12, md: 6 }}>

                            <Typography
                                component="label"
                                htmlFor="contact-name"
                                className="contact-label"
                            >
                                Full Name *
                            </Typography>

                            <TextField
                                fullWidth
                                required
                                id="contact-name"
                                name="name"
                                type="text"
                                placeholder="Enter your name"
                                autoComplete="name"

                                value={name}

                                onChange={(event) => {
                                    setName(event.target.value);
                                    setNameError('');
                                    setSuccess(false);
                                }}

                                error={Boolean(nameError)}
                                helperText={nameError}
                            />

                        </Grid>

                        {/* Mobile Number */}

                        <Grid size={{ xs: 12, md: 6 }}>

                            <Typography
                                component="label"
                                htmlFor="contact-phone"
                                className="contact-label"
                            >
                                Mobile Number *
                            </Typography>

                            <Box className="contact-phone-group">

                                <Box className="contact-country-code">
                                    +91
                                </Box>

                                <TextField
                                    fullWidth
                                    required
                                    id="contact-phone"
                                    name="phone"
                                    type="tel"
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
                                            inputMode: 'numeric'
                                        }
                                    }}
                                />

                            </Box>

                        </Grid>

                        {/* Email Address */}

                        <Grid size={12}>

                            <Typography
                                component="label"
                                htmlFor="contact-email"
                                className="contact-label"
                            >
                                Email Address *
                            </Typography>

                            <TextField
                                fullWidth
                                required
                                id="contact-email"
                                name="email"
                                type="email"
                                placeholder="Enter your email address"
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

                        </Grid>

                        {/* User Category */}

                        <Grid size={{ xs: 12, md: 6 }}>

                            <Typography
                                component="label"
                                htmlFor="contact-user"
                                className="contact-label"
                            >
                                You are a *
                            </Typography>

                            <TextField
                                select
                                fullWidth
                                required
                                id="contact-user"
                                name="user"

                                value={user}

                                onChange={(event) => {
                                    setUser(event.target.value);
                                    setUserError('');
                                    setSuccess(false);
                                }}

                                error={Boolean(userError)}
                                helperText={userError}

                                slotProps={{
                                    select: {
                                        displayEmpty: true,
                                        inputProps: {
                                            'aria-label': 'User Category'
                                        }
                                    }
                                }}
                            >

                                <MenuItem value="" disabled>
                                    Select category
                                </MenuItem>

                                <MenuItem value="Prospective Student">
                                    Prospective Student
                                </MenuItem>

                                <MenuItem value="Existing Student">
                                    Existing Student
                                </MenuItem>

                                <MenuItem value="Parent / Guardian">
                                    Parent / Guardian
                                </MenuItem>

                                <MenuItem value="Faculty">
                                    Faculty
                                </MenuItem>

                                <MenuItem value="Visitor">
                                    Visitor
                                </MenuItem>

                                <MenuItem value="Other">
                                    Other
                                </MenuItem>

                            </TextField>

                        </Grid>

                        {/* Enquiry Category */}

                        <Grid size={{ xs: 12, md: 6 }}>

                            <Typography
                                component="label"
                                htmlFor="contact-category"
                                className="contact-label"
                            >
                                Enquiry Category *
                            </Typography>

                            <TextField
                                select
                                fullWidth
                                required
                                id="contact-category"
                                name="category"

                                value={category}

                                onChange={(event) => {
                                    setCategory(event.target.value);
                                    setCategoryError('');
                                    setSuccess(false);
                                }}

                                error={Boolean(categoryError)}
                                helperText={categoryError}

                                slotProps={{
                                    select: {
                                        displayEmpty: true,
                                        inputProps: {
                                            'aria-label': 'Enquiry Category'
                                        }
                                    }
                                }}
                            >

                                <MenuItem value="" disabled>
                                    Select enquiry
                                </MenuItem>

                                <MenuItem value="Admissions">
                                    Admissions
                                </MenuItem>

                                <MenuItem value="Academics">
                                    Academics
                                </MenuItem>

                                <MenuItem value="Examinations">
                                    Examinations
                                </MenuItem>

                                <MenuItem value="Placements">
                                    Placements
                                </MenuItem>

                                <MenuItem value="Fee Related">
                                    Fee Related
                                </MenuItem>

                                <MenuItem value="Technical Support">
                                    Technical Support
                                </MenuItem>

                                <MenuItem value="Administration">
                                    Administration
                                </MenuItem>

                                <MenuItem value="Other">
                                    Other
                                </MenuItem>

                            </TextField>

                        </Grid>

                        {/* Subject */}

                        <Grid size={12}>

                            <Typography
                                component="label"
                                htmlFor="contact-subject"
                                className="contact-label"
                            >
                                Subject *
                            </Typography>

                            <TextField
                                fullWidth
                                required
                                id="contact-subject"
                                name="subject"
                                type="text"
                                placeholder="Enter the subject"

                                value={subject}

                                onChange={(event) => {
                                    setSubject(event.target.value);
                                    setSubjectError('');
                                    setSuccess(false);
                                }}

                                error={Boolean(subjectError)}
                                helperText={subjectError}
                            />

                        </Grid>

                        {/* Detailed Message */}

                        <Grid size={12}>

                            <Typography
                                component="label"
                                htmlFor="contact-message"
                                className="contact-label"
                            >
                                Detailed Message *
                            </Typography>

                            <TextField
                                fullWidth
                                required
                                multiline
                                rows={4}
                                id="contact-message"
                                name="message"
                                placeholder="Describe your enquiry in detail..."

                                value={message}

                                onChange={(event) => {
                                    setMessage(event.target.value);
                                    setMessageError('');
                                    setSuccess(false);
                                }}

                                error={Boolean(messageError)}
                                helperText={messageError}
                            />

                        </Grid>

                        {/* Privacy Policy */}

                        <Grid size={12}>

                            <Box className="contact-privacy">

                                <Checkbox
                                    id="contact-privacy-checkbox"
                                    required
                                    checked={privacy}

                                    onChange={(event) => {
                                        setPrivacy(event.target.checked);
                                        setPrivacyError('');
                                        setSuccess(false);
                                    }}
                                />

                                <Typography component="div">

                                    <label htmlFor="contact-privacy-checkbox">
                                        I agree to the
                                    </label>

                                    {' '}

                                    <Link
                                        component={RouterLink}
                                        to="/privacy"
                                        underline="none"
                                    >
                                        Privacy Policy.
                                    </Link>

                                </Typography>

                            </Box>

                            {privacyError && (

                                <Typography
                                    className="contact-error"
                                    role="alert"
                                >
                                    {privacyError}
                                </Typography>

                            )}

                        </Grid>

                        {/* Submit Button */}

                        <Grid size={12}>

                            <Button
                                type="submit"
                                variant="contained"
                                fullWidth
                                className="contact-button"
                            >
                                Send Message &rarr;
                            </Button>

                        </Grid>

                    </Grid>

                    {/* Success Message */}

                    {success && (

                        <Alert
                            severity="success"
                            sx={{ marginTop: '16px' }}
                        >
                            Contact details validated successfully!
                            This is a demonstration. No message was sent.
                        </Alert>

                    )}

                </Box>

            </CardContent>

        </Card>
    );
}

export default ContactForm;