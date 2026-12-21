import React from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import engineering from '../../Assets/Images/Homepage/engineering.png';

function Engineering() {
    return (
        <Stack
            component="section"
            className="department-school"
        >

            <Box className="department-image">

                <Box
                    component="img"
                    src={engineering}
                    alt="School of Engineering"
                />

            </Box>

            <Box className="school-text">

                <Typography component="span">
                    I
                </Typography>

                <Typography variant="h3">
                    School of Engineering
                </Typography>

                <Box component="ul">

                    <Typography component="li">
                        Computer Science and Engineering
                    </Typography>

                    <Typography component="li">
                        Artificial Intelligence and Machine Learning
                    </Typography>

                    <Typography component="li">
                        Information Technology
                    </Typography>

                    <Typography component="li">
                        Electronics and Communication Engineering
                    </Typography>

                    <Typography component="li">
                        Mechanical Engineering
                    </Typography>

                </Box>

            </Box>

        </Stack>
    );
}

export default Engineering;