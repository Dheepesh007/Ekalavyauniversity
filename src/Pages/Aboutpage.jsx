import React from 'react';

import Box from '@mui/material/Box';

import AboutHero from '../Sections/About/AboutHero';
import VisionMission from '../Sections/About/VisionMission';
import CoreValues from '../Sections/About/CoreValues';
import AboutSchools from '../Sections/About/AboutSchools';
import Infrastructure from '../Sections/About/Infrastructure';
import CampusGallery from '../Sections/About/CampusGallery';
import WhyChoose from '../Sections/About/WhyChoose';
import ClosingSection from '../Sections/About/ClosingSection';

import '../Assets/Css/About.css';

function Aboutpage() {
    return (
        <Box component="main" className="about-page">

            <AboutHero />

            <VisionMission />

            <CoreValues />

            <AboutSchools />

            <Infrastructure />

            <CampusGallery />

            <WhyChoose />

            <ClosingSection />

        </Box>
    );
}

export default Aboutpage;