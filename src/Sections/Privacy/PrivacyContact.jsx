import React from 'react';

import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';

import { Link as RouterLink } from 'react-router-dom';

import PolicyCard from '../../Components/PolicyCard';

function PrivacyContact() {
    return (
        <PolicyCard title="7. Contact Us">

            <Typography>
                For privacy-related questions, contact:
            </Typography>

            <Typography>

                Email: {' '}

                <Link
                    href="mailto:info@ekalavyauniversity.edu.in"
                    underline="none"
                >
                    info@ekalavyauniversity.edu.in
                </Link>

            </Typography>

            <Typography>

                Phone: {' '}

                <Link
                    href="tel:+918885145893"
                    underline="none"
                >
                    +91 8885145893
                </Link>

            </Typography>

            <Typography>
                Bengaluru, Karnataka
            </Typography>

            <Link
                component={RouterLink}
                to="/contact"
                underline="none"
            >
                Contact Us &rarr;
            </Link>

        </PolicyCard>
    );
}

export default PrivacyContact;