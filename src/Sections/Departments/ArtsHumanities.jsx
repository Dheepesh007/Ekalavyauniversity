import React from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import arts from '../../Assets/Images/Homepage/arts-humanities.png';

function ArtsHumanities() {
    return (
        <Stack
            component="section"
            className="department-school reverse-school"
        >

            <Box className="department-image">

                <Box
                    component="img"
                    src={arts}
                    alt="School of Arts and Humanities"
                />

            </Box>

            <Box className="school-text">

                <Typography component="span">
                    IV
                </Typography>

                <Typography variant="h3">
                    School of Arts & Humanities
                </Typography>

                <Box component="ul">

                    <Typography component="li">
                        English and Literature
                    </Typography>

                    <Typography component="li">
                        History
                    </Typography>

                    <Typography component="li">
                        Psychology
                    </Typography>

                    <Typography component="li">
                        Media and Communication
                    </Typography>

                </Box>

            </Box>

        </Stack>
    );
}

export default ArtsHumanities;