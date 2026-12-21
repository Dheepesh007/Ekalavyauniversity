import React from 'react';
import Box from '@mui/material/Box';

import HeroSection from '../Sections/Homepage/HeroSection';
import AboutSection from '../Sections/Homepage/AboutSection';
import AcademicSchools from '../Sections/Homepage/AcademicSchools';
import Admissions from '../Sections/Homepage/Admissions';
import QuickEnquiry from '../Sections/Homepage/QuickEnquiry';

import '../Assets/Css/Homepage.css';

function Homepage() {
    return (
        <>

            <Box component="main" className="homepage">

                <HeroSection />
                <AboutSection />
                <AcademicSchools />
                <Admissions />
            </Box>
            <QuickEnquiry />

        </>
    );
}

export default Homepage;