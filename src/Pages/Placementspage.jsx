import React from 'react';

import Box from '@mui/material/Box';

import PlacementHero from '../Sections/Placements/PlacementHero';
import PlacementSupport from '../Sections/Placements/PlacementSupport';
import RecruitmentProcess from '../Sections/Placements/RecruitmentProcess';
import CareerDevelopment from '../Sections/Placements/CareerDevelopment';
import IndustryInteraction from '../Sections/Placements/IndustryInteraction';
import CareerPreparation from '../Sections/Placements/CareerPreparation';
import PlacementClosing from '../Sections/Placements/PlacementClosing';

import '../Assets/Css/Placements.css';

function Placementspage() {
    return (
        <Box component="main" className="placements-page">

            <PlacementHero />

            <PlacementSupport />

            <RecruitmentProcess />

            <CareerDevelopment />

            <IndustryInteraction />

            <CareerPreparation />

            <PlacementClosing />

        </Box>
    );
}

export default Placementspage;