import React from 'react';

import Box from '@mui/material/Box';

import AcademicsHero from '../Sections/Academics/AcademicsHero';
import AcademicExcellence from '../Sections/Academics/AcademicExcellence';
import Schools from '../Sections/Academics/Schools';
import Programmes from '../Sections/Academics/Programmes';
import TeachingLearning from '../Sections/Academics/TeachingLearning';
import Examinations from '../Sections/Academics/Examinations';
import AcademicSupport from '../Sections/Academics/AcademicSupport';
import AcademicJourney from '../Sections/Academics/AcademicJourney';

import '../Assets/Css/Academics.css';

function Academicspage() {
    return (
        <Box component="main" className="academics-page">

            <AcademicsHero />

            <AcademicExcellence />

            <Schools />

            <Programmes />

            <TeachingLearning />

            <Examinations />

            <AcademicSupport />

            <AcademicJourney />

        </Box>
    );
}

export default Academicspage;