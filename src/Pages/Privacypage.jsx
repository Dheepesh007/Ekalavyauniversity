import React from 'react';

import Container from '@mui/material/Container';

import PrivacyHero from '../Sections/Privacy/PrivacyHero';
import PrivacyContent from '../Sections/Privacy/PrivacyContent';
import PrivacyContact from '../Sections/Privacy/PrivacyContact';

import '../Assets/Css/Privacy.css';

function Privacypage() {
    return (
        <Container
            component="main"
            maxWidth={false}
            className="privacy-page"
        >

            <PrivacyHero />

            <PrivacyContent />

            <PrivacyContact />

        </Container>
    );
}

export default Privacypage;