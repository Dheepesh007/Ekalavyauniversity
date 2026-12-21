import React from 'react';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import PolicyCard from '../../Components/PolicyCard';

function PrivacyContent() {
    return (
        <Box id="privacy-content">

            {/* Information We Collect */}

            <PolicyCard title="1. Information We Collect">

                <Typography>
                    We may collect your name, email address,
                    phone number, academic details and
                    account information.
                </Typography>

            </PolicyCard>

            {/* How We Use Your Information */}

            <PolicyCard title="2. How We Use Your Information">

                <Typography>
                    Your information is used for student
                    registration, academic management,
                    communication and university services.
                </Typography>

            </PolicyCard>

            {/* Data Protection */}

            <PolicyCard title="3. Data Protection">

                <Typography>
                    We take reasonable measures to protect
                    personal information from unauthorized
                    access, misuse or disclosure.
                </Typography>

            </PolicyCard>

            {/* Information Sharing */}

            <PolicyCard title="4. Information Sharing">

                <Typography>
                    Personal information is not shared with
                    unauthorized third parties, except where
                    required for legitimate university
                    operations or by law.
                </Typography>

            </PolicyCard>

            {/* Cookies */}

            <PolicyCard title="5. Cookies">

                <Typography>
                    The website may use cookies to improve
                    user experience and maintain account
                    sessions.
                </Typography>

            </PolicyCard>

            {/* Policy Updates */}

            <PolicyCard title="6. Policy Updates">

                <Typography>
                    Ekalavya University may update this
                    Privacy Policy when necessary. Changes
                    will be published on this page.
                </Typography>

            </PolicyCard>

        </Box>
    );
}

export default PrivacyContent;