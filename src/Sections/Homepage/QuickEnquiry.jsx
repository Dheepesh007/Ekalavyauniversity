import React, { useState } from 'react';

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Alert from '@mui/material/Alert';
import Link from '@mui/material/Link';

import CloseIcon from '@mui/icons-material/Close';

import { Link as RouterLink } from 'react-router-dom';

function QuickEnquiry() {

    const [open, setOpen] = useState(false);

    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [message, setMessage] = useState('');

    const [nameError, setNameError] = useState('');
    const [phoneError, setPhoneError] = useState('');
    const [messageError, setMessageError] = useState('');

    const [success, setSuccess] = useState(false);

    function submitEnquiry(event) {

        event.preventDefault();

        var namePattern = /^[A-Za-z ]+$/;
        var phonePattern = /^[6-9][0-9]{9}$/;

        var valid = true;

        setSuccess(false);

        // Name Validation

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

        // Message Validation

        if (message.trim() === '') {

            setMessageError('Please enter your message.');

            valid = false;

        } else {

            setMessageError('');
        }

        if (valid === false) {
            return;
        }

        // Console Output

        console.log('Quick Enquiry validated successfully');

        // Alert Output

        alert(
            'Name: ' + name.trim() +
            '\nMobile Number: +91 ' + phone +
            '\nMessage: ' + message.trim()
        );

        setSuccess(true);

        // Reset Form

        setName('');
        setPhone('');
        setMessage('');
    }

    return (
        <>

            {/* Quick Enquiry Button */}

            <Button
                id="enquiry-button"
                className="home-button"
                variant="contained"
                onClick={() => setOpen(true)}
            >
                Quick Enquiry &rarr;
            </Button>

            {/* Quick Enquiry Form */}

            {open && (

                <Paper id="enquiry-form" elevation={8}>

                    <IconButton
                        aria-label="Close enquiry"
                        onClick={() => setOpen(false)}
                        sx={{
                            float: 'right',
                            color: '#D9B76E'
                        }}
                    >
                        <CloseIcon />
                    </IconButton>

                    <Typography variant="h2">
                        Quick Enquiry
                    </Typography>

                    <Typography sx={{ color: '#D9B76E' }}>
                        ━━━━ ◆ ━━━━
                    </Typography>

                    <Typography sx={{ marginBottom: '16px' }}>
                        Have a question? We are here to help.
                    </Typography>

                    <Box
                        component="form"
                        onSubmit={submitEnquiry}
                        noValidate
                    >

                        {/* Name */}

                        <TextField
                            fullWidth
                            required
                            placeholder="Your Name"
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
                                    'aria-label': 'Your Name'
                                }
                            }}
                            sx={{ marginBottom: '16px' }}
                        />

                        {/* Mobile Number */}

                        <Box className="phone-group">

                            <Box className="country-code">
                                +91
                            </Box>

                            <TextField
                                fullWidth
                                required
                                type="tel"
                                placeholder="Mobile Number"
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
                                        'aria-label': 'Indian Mobile Number'
                                    }
                                }}
                            />

                        </Box>

                        {/* Message */}

                        <TextField
                            fullWidth
                            required
                            multiline
                            rows={3}
                            placeholder="Your Message"
                            value={message}
                            onChange={(event) => {
                                setMessage(event.target.value);
                                setMessageError('');
                                setSuccess(false);
                            }}
                            error={Boolean(messageError)}
                            helperText={messageError}
                            slotProps={{
                                htmlInput: {
                                    'aria-label': 'Your Message'
                                }
                            }}
                            sx={{ marginBottom: '16px' }}
                        />

                        <Button
                            type="submit"
                            variant="contained"
                            fullWidth
                            className="home-button"
                        >
                            Submit Enquiry
                        </Button>

                    </Box>

                    {success && (

                        <Alert
                            severity="success"
                            sx={{ marginTop: '16px' }}
                        >
                            Enquiry details validated successfully!
                        </Alert>

                    )}

                    <Typography sx={{ marginTop: '16px' }}>

                        Need detailed assistance?

                        <Link
                            component={RouterLink}
                            to="/contact"
                            underline="none"
                            sx={{ color: '#D9B76E' }}
                        >
                            {' '}Contact Us &rarr;
                        </Link>

                    </Typography>

                </Paper>

            )}

        </>
    );
}

export default QuickEnquiry;