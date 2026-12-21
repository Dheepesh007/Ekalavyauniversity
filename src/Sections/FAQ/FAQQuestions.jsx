import React from 'react';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';

import FAQItem from '../../Components/FAQItem';

function FAQQuestions() {
    return (
        <Box id="faq-questions">

            <Grid container spacing={3}>

                {/* 01. General Questions */}

                <Grid size={{ xs: 12, md: 6 }}>

                    <Box
                        component="section"
                        id="general"
                        className="faq-section"
                    >

                        <Typography variant="h3">
                            01. General Questions
                        </Typography>

                        <FAQItem
                            question="What is Ekalavya University?"
                            answer="Ekalavya University is committed to academic excellence, innovation and student development."
                        />

                        <FAQItem
                            question="Where is Ekalavya University located?"
                            answer="Ekalavya University is located in Bengaluru, Karnataka."
                        />

                        <FAQItem
                            question="How can I contact the university?"
                            answer="Contact the university through the Contact Us page, email or phone."
                        />

                    </Box>

                </Grid>

                {/* 02. Admissions */}

                <Grid size={{ xs: 12, md: 6 }}>

                    <Box
                        component="section"
                        id="faq-admissions"
                        className="faq-section"
                    >

                        <Typography variant="h3">
                            02. Admissions
                        </Typography>

                        <FAQItem
                            question="How can I apply for admission?"
                            answer="Contact the university administration for information about the admission procedure."
                        />

                        <FAQItem
                            question="What documents are required for admission?"
                            answer="Academic certificates, identification proof, photographs and other required documents."
                        />

                        <FAQItem
                            question="Can I check my admission status online?"
                            answer="Admission status can be checked through the student portal when the feature is enabled."
                        />

                    </Box>

                </Grid>

                {/* 03. Academics */}

                <Grid size={{ xs: 12, md: 6 }}>

                    <Box
                        component="section"
                        id="academics"
                        className="faq-section"
                    >

                        <Typography variant="h3">
                            03. Academics
                        </Typography>

                        <FAQItem
                            question="What courses are offered?"
                            answer="Visit the Academics and Departments pages to explore available academic programmes."
                        />

                        <FAQItem
                            question="Where can I find the academic calendar?"
                            answer="Contact the academic administration for the latest academic calendar."
                        />

                        <FAQItem
                            question="How can I access study materials?"
                            answer="Study materials can be obtained through faculty members and the academic portal when available."
                        />

                    </Box>

                </Grid>

                {/* 04. Examinations */}

                <Grid size={{ xs: 12, md: 6 }}>

                    <Box
                        component="section"
                        id="faq-examinations"
                        className="faq-section"
                    >

                        <Typography variant="h3">
                            04. Examinations
                        </Typography>

                        <FAQItem
                            question="Where can I check examination schedules?"
                            answer="Examination schedules are provided by the examination department."
                        />

                        <FAQItem
                            question="How can I check my examination results?"
                            answer="Results can be accessed through student accounts when the results feature is available."
                        />

                        <FAQItem
                            question="What should I do if there is an error in my result?"
                            answer="Contact the examination department for assistance."
                        />

                    </Box>

                </Grid>

                {/* 05. Student Services */}

                <Grid size={{ xs: 12, md: 6 }}>

                    <Box
                        component="section"
                        id="students"
                        className="faq-section"
                    >

                        <Typography variant="h3">
                            05. Student Services
                        </Typography>

                        <FAQItem
                            question="How can I access my student profile?"
                            answer="Student profiles can be accessed using registered credentials when the student portal is enabled."
                        />

                        <FAQItem
                            question="How can I update my personal information?"
                            answer="Contact the administration department for assistance."
                        />

                        <FAQItem
                            question="How can I contact student support?"
                            answer="Visit the Contact Us page for student support."
                        />

                    </Box>

                </Grid>

                {/* 06. Faculty */}

                <Grid size={{ xs: 12, md: 6 }}>

                    <Box
                        component="section"
                        id="faculty"
                        className="faq-section"
                    >

                        <Typography variant="h3">
                            06. Faculty
                        </Typography>

                        <FAQItem
                            question="Where can I find faculty information?"
                            answer="Visit the Faculty page to view faculty names, departments and designations."
                        />

                        <FAQItem
                            question="How can I contact a faculty member?"
                            answer="Use the Contact button available on the Faculty page."
                        />

                    </Box>

                </Grid>

                {/* 07. Login and Account */}

                <Grid size={{ xs: 12, md: 6 }}>

                    <Box
                        component="section"
                        id="account"
                        className="faq-section"
                    >

                        <Typography variant="h3">
                            07. Login and Account
                        </Typography>

                        <FAQItem
                            question="How can I log in to the system?"
                            answer="Visit the Log In page and enter your registered email address and password."
                        />

                        <FAQItem
                            question="What should I do if I forget my password?"
                            answer="Visit the Forgot Password page or contact the university support team for assistance."
                        />

                        <FAQItem
                            question="How can I create a new account?"
                            answer="Visit the Sign Up page and complete the registration form."
                        />

                    </Box>

                </Grid>

                {/* 08. Technical Support */}

                <Grid size={{ xs: 12, md: 6 }}>

                    <Box
                        component="section"
                        id="technical"
                        className="faq-section"
                    >

                        <Typography variant="h3">
                            08. Technical Support
                        </Typography>

                        <FAQItem
                            question="What should I do if the website is not working?"
                            answer="Check your internet connection and try again. If the issue continues, contact technical support."
                        />

                        <FAQItem
                            question="Why can't I log in to my account?"
                            answer="Check your login credentials or contact the university support team."
                        />

                    </Box>

                </Grid>

            </Grid>

        </Box>
    );
}

export default FAQQuestions;