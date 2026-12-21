import React from 'react';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import logo from '../Assets/Images/Common/logo.png';

function Header() {
    return (
        <Stack
            component="header"
            direction="row"
            spacing={3}
            sx={{
                justifyContent: 'center',
                alignItems: 'center',
                background: 'linear-gradient(to right, #180D09, #4A0710, #180D09)',
                padding: { xs: '12px', md: '20px' },
                borderBottom: '5px double #D9B76E'
            }}
        >

            <Box
                component="img"
                src={logo}
                alt="University Logo"
                sx={{
                    width: { xs: '65px', md: '130px' },
                    mixBlendMode: 'screen'
                }}
            />

            <Box sx={{ textAlign: 'center' }}>

                <Typography
                    variant="h4"
                    component="h1"
                    sx={{
                        color: '#D9B76E',
                        fontSize: { xs: '18px', md: '38px' },
                        letterSpacing: { xs: '1px', md: '3px' },
                        fontWeight: 'bold'
                    }}
                >
                    EKALAVYA UNIVERSITY
                </Typography>

                <Typography
                    variant="body1"
                    sx={{
                        color: '#F3E9D5',
                        fontSize: { xs: '11px', md: '16px' },
                        marginTop: '10px'
                    }}
                >
                    Where Dedication Becomes Excellence
                </Typography>

            </Box>

        </Stack>
    );
}

export default Header;