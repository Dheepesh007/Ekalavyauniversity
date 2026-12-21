import React from 'react';

import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';

import { Link as RouterLink } from 'react-router-dom';

import PolicyCard from '../../Components/PolicyCard';

function TermsContact() {
    return (
        <PolicyCard title="9. Contact Information">

            <Typography>
                For questions regarding these terms, contact:
            </Typography>

            <Typography>
                Ekalavya University
            </Typography>

            <Typography>
                Bengaluru, Karnataka - 560100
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

                Email: {' '}

                <Link
                    href="mailto:info@ekalavyauniversity.edu.in"
                    underline="none"
                >
                    info@ekalavyauniversity.edu.in
                </Link>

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

export default TermsContact;