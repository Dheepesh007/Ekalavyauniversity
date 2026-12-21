import React from 'react';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import campus from '../../Assets/Images/Homepage/campus.png';

function DepartmentHero() {
    return (
        <Box
            component="section"
            id="department-hero"
            sx={{
                backgroundImage: `linear-gradient(#0007, #180D09),
                url(${campus})`,
                backgroundPosition: 'center',
                backgroundSize: 'cover'
            }}
        >

            <Typography>
                DISCOVER ◆ LEARN ◆ ACHIEVE
            </Typography>

            <Typography variant="h2">
                Our Academic Departments
            </Typography>

            <Typography sx={{ color: '#D9B76E' }}>
                ━━━━ ◆ ━━━━
            </Typography>

            <Typography>
                Four schools. Diverse disciplines.
                One pursuit of excellence.
            </Typography>

        </Box>
    );
}

export default DepartmentHero;