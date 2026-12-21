import React, { useState } from 'react';

import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Drawer from '@mui/material/Drawer';
import MenuIcon from '@mui/icons-material/Menu';

import { Link } from 'react-router-dom';

function Navbar() {

    const [open, setOpen] = useState(false);

    return (
        <AppBar
            position="static"
            elevation={0}
            sx={{
                backgroundColor: '#21090D',
                borderBottom: '2px solid #B08D45'
            }}
        >

            <Toolbar
                sx={{
                    justifyContent: {
                        xs: 'space-between',
                        md: 'center'
                    }
                }}
            >

                {/* Desktop Navigation */}

                <Box
                    sx={{
                        display: { xs: 'none', md: 'flex' },
                        gap: '20px',

                        '& .MuiButton-root': {
                            color: '#D9B76E',
                            fontSize: '14px',
                            padding: '8px 12px',
                            borderRadius: 0,
                            textTransform: 'none',
                            transition: '0.3s'
                        },

                        '& .MuiButton-root:hover': {
                            backgroundColor: '#D9B76E',
                            color: '#21090D'
                        }
                    }}
                >

                    <Button component={Link} to="/">
                        Home
                    </Button>

                    <Button component={Link} to="/academics">
                        Academics
                    </Button>

                    <Button component={Link} to="/departments">
                        Departments
                    </Button>

                    <Button component={Link} to="/placements">
                        Placements
                    </Button>

                    <Button component={Link} to="/faculty">
                        Faculty
                    </Button>

                    <Button component={Link} to="/about">
                        About Us
                    </Button>

                    <Button component={Link} to="/login">
                        Log In
                    </Button>

                </Box>

                {/* Mobile Menu Text */}

                <Typography
                    sx={{
                        display: { xs: 'block', md: 'none' },
                        color: '#D9B76E',
                        fontSize: '15px'
                    }}
                >
                    MENU
                </Typography>

                {/* Hamburger Button */}

                <IconButton
                    aria-label="Open navigation menu"
                    onClick={() => setOpen(true)}
                    sx={{
                        display: { xs: 'flex', md: 'none' },
                        color: '#D9B76E',
                        border: '1px solid #B08D45',
                        borderRadius: 0
                    }}
                >
                    <MenuIcon />
                </IconButton>

            </Toolbar>

            {/* Mobile Navigation */}

            <Drawer
                anchor="right"
                open={open}
                onClose={() => setOpen(false)}
                sx={{
                    display: { xs: 'block', md: 'none' }
                }}
            >

                <Box
                    sx={{
                        width: '250px',
                        minHeight: '100%',
                        backgroundColor: '#21090D',
                        boxSizing: 'border-box',
                        padding: '20px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '10px',

                        '& .MuiButton-root': {
                            color: '#D9B76E',
                            padding: '12px',
                            borderRadius: 0,
                            borderBottom: '1px solid #B08D45',
                            textTransform: 'none'
                        },

                        '& .MuiButton-root:hover': {
                            backgroundColor: '#D9B76E',
                            color: '#21090D'
                        }
                    }}
                >

                    <Typography
                        sx={{
                            color: '#D9B76E',
                            textAlign: 'center',
                            marginBottom: '15px'
                        }}
                    >
                        MENU
                    </Typography>

                    <Button
                        component={Link}
                        to="/"
                        onClick={() => setOpen(false)}
                    >
                        Home
                    </Button>

                    <Button
                        component={Link}
                        to="/academics"
                        onClick={() => setOpen(false)}
                    >
                        Academics
                    </Button>

                    <Button
                        component={Link}
                        to="/departments"
                        onClick={() => setOpen(false)}
                    >
                        Departments
                    </Button>

                    <Button
                        component={Link}
                        to="/placements"
                        onClick={() => setOpen(false)}
                    >
                        Placements
                    </Button>

                    <Button
                        component={Link}
                        to="/faculty"
                        onClick={() => setOpen(false)}
                    >
                        Faculty
                    </Button>

                    <Button
                        component={Link}
                        to="/about"
                        onClick={() => setOpen(false)}
                    >
                        About Us
                    </Button>

                    <Button
                        component={Link}
                        to="/login"
                        onClick={() => setOpen(false)}
                    >
                        Log In
                    </Button>

                </Box>

            </Drawer>

        </AppBar>
    );
}

export default Navbar;