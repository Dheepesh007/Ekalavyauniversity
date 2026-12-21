import React from 'react';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';

import { Link as RouterLink } from 'react-router-dom';

import PolicyCard from '../../Components/PolicyCard';

function TermsContent() {
    return (
        <Box id="terms-content">

            {/* 1. Use of the System */}

            <PolicyCard title="1. Use of the System">

                <Typography>
                    The CMS is intended for authorized students,
                    faculty and administrative staff for academic
                    and institutional purposes.
                </Typography>

            </PolicyCard>

            {/* 2. Account and Security */}

            <PolicyCard title="2. Account and Security">

                <Typography>
                    Users are responsible for maintaining the
                    confidentiality of their login credentials
                    and account activities.
                </Typography>

                <Typography>
                    Passwords must not be shared with
                    unauthorized individuals.
                </Typography>

            </PolicyCard>

            {/* 3. Acceptable Use */}

            <PolicyCard title="3. Acceptable Use">

                <Typography>
                    Users must not misuse the system, attempt
                    unauthorized access or perform activities
                    that compromise data security.
                </Typography>

                <Typography>
                    All users must follow university rules
                    and regulations.
                </Typography>

            </PolicyCard>

            {/* 4. Data and Privacy */}

            <PolicyCard title="4. Data and Privacy">

                <Typography>

                    Personal and academic information is
                    handled in accordance with our {' '}

                    <Link
                        component={RouterLink}
                        to="/privacy"
                        underline="none"
                    >
                        Privacy Policy.
                    </Link>

                </Typography>

                <Typography>
                    The university aims to protect user
                    information and maintain data confidentiality.
                </Typography>

            </PolicyCard>

            {/* 5. User Responsibilities */}

            <PolicyCard title="5. User Responsibilities">

                <Typography>
                    Users must provide accurate information,
                    maintain updated profiles and ensure that
                    submitted details are complete.
                </Typography>

            </PolicyCard>

            {/* 6. System Availability */}

            <PolicyCard title="6. System Availability">

                <Typography>
                    Temporary interruptions may occur due to
                    maintenance, technical issues or system
                    upgrades.
                </Typography>

            </PolicyCard>

            {/* 7. Intellectual Property */}

            <PolicyCard title="7. Intellectual Property">

                <Typography>
                    University logos, content and digital
                    resources belong to Ekalavya University
                    or their respective owners.
                </Typography>

                <Typography>
                    Unauthorized copying, distribution or
                    modification is prohibited.
                </Typography>

            </PolicyCard>

            {/* 8. Changes to Terms */}

            <PolicyCard title="8. Changes to Terms">

                <Typography>
                    Ekalavya University may update these
                    Terms & Conditions when necessary.
                    Continued use of the system implies
                    acceptance of the revised terms.
                </Typography>

            </PolicyCard>

        </Box>
    );
}

export default TermsContent;