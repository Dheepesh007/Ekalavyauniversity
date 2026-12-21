import React from 'react';

import Container from '@mui/material/Container';

import TermsHero from '../Sections/Terms/TermsHero';
import TermsContent from '../Sections/Terms/TermsContent';
import TermsContact from '../Sections/Terms/TermsContact';

import '../Assets/Css/Terms.css';

function Termspage() {
    return (
        <Container
            component="main"
            maxWidth={false}
            className="terms-page"
        >

            <TermsHero />

            <TermsContent />

            <TermsContact />

        </Container>
    );
}

export default Termspage;