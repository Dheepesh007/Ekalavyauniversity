import React from 'react';

import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';

function PolicyCard(props) {
    return (
        <Card
            component="section"
            className="policy-card"
            elevation={0}
        >

            <CardContent>

                <Typography variant="h3">
                    {props.title}
                </Typography>

                <Divider
                    sx={{
                        borderColor: '#B08D45',
                        marginBottom: '15px'
                    }}
                />

                {props.children}

            </CardContent>

        </Card>
    );
}

export default PolicyCard;