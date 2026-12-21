import React from 'react';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import classroom from '../../Assets/Images/About/classroom.jpg';

function AcademicExcellence() {
    return (
        <Box
            component="section"
            id="academic-excellence"
            sx={{
                backgroundImage: `linear-gradient(to right,
                #180D09 10%, #180D09DD 35%, transparent),
                url(${classroom})`,

                '@media (max-width: 767px)': {
                    backgroundImage: `linear-gradient(
                    #180D0977, #180D09EE),
                    url(${classroom})`
                }
            }}
        >

            <Box className="excellence-text">

                <Typography variant="h2">
                    Academic Excellence
                </Typography>

                <Typography className="symbol">
                    ━━━━ ◆ ━━━━
                </Typography>

                <Typography>
                    At Ekalavya University, education combines
                    theoretical knowledge, practical learning
                    and innovative thinking.
                </Typography>

                <Typography>
                    We encourage students to develop their skills,
                    explore new ideas and prepare for successful
                    professional careers.
                </Typography>

            </Box>

        </Box>
    );
}

export default AcademicExcellence;