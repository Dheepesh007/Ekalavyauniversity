import React from 'react';

import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';

import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

function FAQItem(props) {
    return (
        <Accordion
            className="faq-item"
            disableGutters
            elevation={0}
        >

            <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
            >

                <Typography className="faq-question">
                    {props.question}
                </Typography>

            </AccordionSummary>

            <AccordionDetails>

                <Typography className="faq-answer">
                    {props.answer}
                </Typography>

            </AccordionDetails>

        </Accordion>
    );
}

export default FAQItem;