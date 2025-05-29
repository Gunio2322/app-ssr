import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Container, Typography, Button } from '@mui/material';

const About = () => {
    return (
        <>
            <Helmet>
                <title>About Us srus</title>
                <meta name="description" content="Learn more about us on this page." />
                <link rel="canonical" href="http://example.com/about" />
            </Helmet>

            <Container>
                <Typography variant="h1" gutterBottom>
                    About Us
                </Typography>
                <Typography variant="body1" paragraph>
                    This is the About page of the React SSR application.
                </Typography>
                <Button variant="contained" color="primary">
                    Learn More
                </Button>
            </Container>
        </>
    );
};

export default About;