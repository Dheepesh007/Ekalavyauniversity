import React from 'react';

import Box from '@mui/material/Box';

import DepartmentHero from '../Sections/Departments/DepartmentHero';
import AcademicOverview from '../Sections/Departments/AcademicOverview';
import Engineering from '../Sections/Departments/Engineering';
import Management from '../Sections/Departments/Management';
import Sciences from '../Sections/Departments/Sciences';
import ArtsHumanities from '../Sections/Departments/ArtsHumanities';
import AcademicGuidance from '../Sections/Departments/AcademicGuidance';
import DepartmentAdmissions from '../Sections/Departments/DepartmentAdmissions';

import '../Assets/Css/Departments.css';

function Departmentspage() {
    return (
        <Box component="main" className="departments-page">

            <DepartmentHero />

            <AcademicOverview />

            <Box id="department-list">

                <Engineering />

                <Management />

                <Sciences />

                <ArtsHumanities />

            </Box>

            <AcademicGuidance />

            <DepartmentAdmissions />

        </Box>
    );
}

export default Departmentspage;