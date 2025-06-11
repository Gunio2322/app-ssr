import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Container, Typography, Button } from '@mui/material';
import AboutDetails from '../components/AboutDetails'; // Import your AboutDetails component

const About = () => {
    return (
        <>
            <Helmet>
                <title>O naszej firmie</title>
                <meta name="description" content="Learn more about us on this page." />
                <link rel="canonical" href="http://example.com/about" />
            </Helmet>


<AboutDetails />


{/*  */}
        </>
    );
};

export default About;