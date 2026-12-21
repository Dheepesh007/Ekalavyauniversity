import React from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

function FAQCategories() {
    return (
        <Box
            component="nav"
            id="faq-categories"
            aria-label="FAQ Categories"
        >

            <Button variant="outlined" href="#general">
                General
            </Button>

            <Button variant="outlined" href="#faq-admissions">
                Admissions
            </Button>

            <Button variant="outlined" href="#academics">
                Academics
            </Button>

            <Button variant="outlined" href="#faq-examinations">
                Examinations
            </Button>

            <Button variant="outlined" href="#students">
                Student Services
            </Button>

            <Button variant="outlined" href="#faculty">
                Faculty
            </Button>

            <Button variant="outlined" href="#account">
                Account
            </Button>

            <Button variant="outlined" href="#technical">
                Technical Support
            </Button>

        </Box>
    );
}

export default FAQCategories;