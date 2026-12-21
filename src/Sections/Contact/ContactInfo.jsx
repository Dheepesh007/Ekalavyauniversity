import React from 'react';

import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Link from '@mui/material/Link';

import { Link as RouterLink } from 'react-router-dom';

function ContactInfo() {
    return (
        <Card className="contact-card" elevation={0}>

            <CardContent>

                <Typography variant="h3">
                    Get In Touch
                </Typography>

                {/* University Name */}

                <Typography className="contact-info">

                    <b>University</b>

                    <br />

                    Ekalavya University

                </Typography>

                {/* Campus Address */}

                <Typography className="contact-info">

                    <b>Campus Address</b>

                    <br />

                    Bengaluru, Karnataka

                    <br />

                    India - 560100

                </Typography>

                {/* Phone Number */}

                <Typography className="contact-info">

                    <b>Phone</b>

                    <br />

                    <Link
                        href="tel:+918885145893"
                        underline="none"
                    >
                        +91 8885145893
                    </Link>

                </Typography>

                {/* Email Address */}

                <Typography className="contact-info">

                    <b>Email</b>

                    <br />

                    <Link
                        href="mailto:info@ekalavyauniversity.edu.in"
                        underline="none"
                    >
                        info@ekalavyauniversity.edu.in
                    </Link>

                </Typography>

                {/* Working Hours */}

                <Typography className="contact-info">

                    <b>Working Hours</b>

                    <br />

                    Monday - Saturday

                    <br />

                    9:00 AM - 5:00 PM

                </Typography>

                {/* Google Maps */}

                <Button
                    href="https://www.google.com/maps/search/?api=1&query=Bengaluru+Karnataka+560100"
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="contained"
                    fullWidth
                    className="contact-button"
                >
                    View Location &rarr;
                </Button>

                {/* FAQ Section */}

                <Typography
                    variant="h3"
                    sx={{ marginTop: '24px' }}
                >
                    Need Immediate Assistance?
                </Typography>

                <Typography>
                    For common questions regarding admissions,
                    examinations and university services,
                    visit our FAQ page.
                </Typography>

                <Link
                    component={RouterLink}
                    to="/faq"
                    underline="none"
                >
                    Frequently Asked Questions &rarr;
                </Link>

            </CardContent>

        </Card>
    );
}

export default ContactInfo;