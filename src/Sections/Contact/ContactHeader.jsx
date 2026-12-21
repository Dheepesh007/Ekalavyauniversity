import React from 'react';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

function ContactHeader() {
    return (
        <Box className="contact-header">

            <Typography variant="h2">
                Connect With Ekalavya
            </Typography>

            <Typography sx={{ color: '#D9B76E' }}>
                ━━━━ ◆ ━━━━
            </Typography>

            <Typography>
                Every great journey begins with a conversation.
            </Typography>

            <Typography>
                Connect with our university for information,
                assistance and support.
            </Typography>

        </Box>
    );
}

export default ContactHeader;