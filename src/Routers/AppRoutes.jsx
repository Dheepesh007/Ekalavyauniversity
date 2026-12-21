import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Homepage from '../Pages/Homepage';
import Aboutpage from '../Pages/Aboutpage';
import Academicspage from '../Pages/Academicspage';
import Departmentspage from '../Pages/Departmentspage';
import Placementspage from '../Pages/Placementspage';
import FacultyPage from '../Pages/FacultyPage';
import Loginpage from '../Pages/Loginpage';
import Signuppage from '../Pages/Signuppage';
import Forgotpasswordpage from '../Pages/Forgotpasswordpage';
import Contactpage from '../Pages/Contactpage';
import FAQpage from '../Pages/FAQpage';
import Privacypage from '../Pages/Privacypage';
import Termspage from '../Pages/Termspage';

function AppRoutes() {
    return (
        <Routes>

            <Route path="/" element={<Homepage />} />
            <Route path="/about" element={<Aboutpage />} />
            <Route path="/academics" element={<Academicspage />} />
            <Route path="/departments" element={<Departmentspage />} />
            <Route path="/placements" element={<Placementspage />} />
            <Route path="/faculty" element={<FacultyPage />} />
            <Route path="/login" element={<Loginpage />} />
            <Route path="/signup" element={<Signuppage />} />
            <Route path="/forgot-password" element={<Forgotpasswordpage />} />
            <Route path="/contact" element={<Contactpage />} />
            <Route path="/faq" element={<FAQpage />} />
            <Route path="/privacy" element={<Privacypage />} />
            <Route path="/terms" element={<Termspage />} />

        </Routes>
    );
}

export default AppRoutes;