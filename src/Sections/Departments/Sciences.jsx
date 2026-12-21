import React from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import sciences from '../../Assets/Images/Homepage/sciences.png';

function Sciences() {
    return (
        <Stack
            component="section"
            className="department-school"
        >

            <Box className="department-image">

                <Box
                    component="img"
                    src={sciences}
                    alt="School of Sciences"
                />

            </Box>

            <Box className="school-text">

                <Typography component="span">
                    III
                </Typography>

                <Typography variant="h3">
                    School of Sciences
                </Typography>

                <Box component="ul">

                    <Typography component="li">
                        Mathematics
                    </Typography>

                    <Typography component="li">
                        Physics
                    </Typography>

                    <Typography component="li">
                        Chemistry
                    </Typography>

                    <Typography component="li">
                        Biotechnology
                    </Typography>

                </Box>

            </Box>

        </Stack>
    );
}

export default Sciences;