import React from 'react';

import Box from '@mui/material/Box';

import FacultyHero from '../Sections/Faculty/FacultyHero';
import FacultyGallery from '../Sections/Faculty/FacultyGallery';
import TeachingPhilosophy from '../Sections/Faculty/TeachingPhilosophy';
import FacultySchools from '../Sections/Faculty/FacultySchools';
import FacultyCommunity from '../Sections/Faculty/FacultyCommunity';

import '../Assets/Css/Faculty.css';

function FacultyPage() {
    return (
        <Box component="main" className="faculty-page">

            <FacultyHero />

            <FacultyGallery />

            <TeachingPhilosophy />

            <FacultySchools />

            <FacultyCommunity />

        </Box>
    );
}

export default FacultyPage;