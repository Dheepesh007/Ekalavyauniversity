import React from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import management from '../../Assets/Images/Homepage/management.png';

function Management() {
    return (
        <Stack
            component="section"
            className="department-school reverse-school"
        >

            <Box className="department-image">

                <Box
                    component="img"
                    src={management}
                    alt="School of Management"
                />

            </Box>

            <Box className="school-text">

                <Typography component="span">
                    II
                </Typography>

                <Typography variant="h3">
                    School of Management
                </Typography>

                <Box component="ul">

                    <Typography component="li">
                        Business Administration
                    </Typography>

                    <Typography component="li">
                        Finance and Accounting
                    </Typography>

                    <Typography component="li">
                        Marketing
                    </Typography>

                    <Typography component="li">
                        Human Resource Management
                    </Typography>

                </Box>

            </Box>

        </Stack>
    );
}

export default Management;