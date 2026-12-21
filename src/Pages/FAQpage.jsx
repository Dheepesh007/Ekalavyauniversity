import React from 'react';

import Box from '@mui/material/Box';

import FAQHero from '../Sections/FAQ/FAQHero';
import FAQCategories from '../Sections/FAQ/FAQCategories';
import FAQQuestions from '../Sections/FAQ/FAQQuestions';
import FAQSupport from '../Sections/FAQ/FAQSupport';

import '../Assets/Css/FAQ.css';

function FAQpage() {
    return (
        <Box component="main" className="faq-page">

            <FAQHero />

            <FAQCategories />

            <FAQQuestions />

            <FAQSupport />

        </Box>
    );
}

export default FAQpage;