import React from 'react';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';

import ContactHeader from '../Sections/Contact/ContactHeader';
import ContactInfo from '../Sections/Contact/ContactInfo';
import ContactForm from '../Sections/Contact/ContactForm';

import campus from '../Assets/Images/Homepage/campus.png';

import '../Assets/Css/Contact.css';

function Contactpage() {
    return (
        <Box
            component="main"
            id="contact-section"
            sx={{
                backgroundImage: `linear-gradient(
                #0009, #000D),
                url(${campus})`
            }}
        >

            <ContactHeader />

            <Container className="contact-cards">

                <Grid
                    container
                    spacing={3}
                    sx={{
                        justifyContent: 'center',
                        alignItems: 'flex-start'
                    }}
                >

                    {/* Contact Information */}

                    <Grid size={{ xs: 12, lg: 4 }}>

                        <ContactInfo />

                    </Grid>

                    {/* Contact Form */}

                    <Grid size={{ xs: 12, lg: 7 }}>

                        <ContactForm />

                    </Grid>

                </Grid>

            </Container>

        </Box>
    );
}

export default Contactpage;