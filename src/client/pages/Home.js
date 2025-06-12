import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Box } from '@mui/material'; // Import Box for layout
import Hero from '../components/Hero';
import Cards from '../components/Cards';
import Highlights from '../components/Highlights';
import Servis from '../components/Servis';

const Home = () => {
    return (
        <Box sx={{ backgroundColor: '#07182a' }}>
            <Helmet>
                <title>Home</title>
                <meta name="description" content="Learn more about us on this page." />
            </Helmet>
            <Hero />
            <Cards />
            <Highlights />
            <Servis />
        </Box>
    );
};

export default Home;