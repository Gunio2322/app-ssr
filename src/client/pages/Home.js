import React from 'react';
import { Helmet } from 'react-helmet-async';
import Features from '../components/Features';
import LogoCollection from '../components/LogoCollection';
import Highlights from '../components/Highlights';
import Pricing from '../components/Pricing';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import Footer from '../components/Footer';
import AppAppBar from '../components/AppAppBar';
import Hero from '../components/Hero';
import { Divider } from '@mui/material'; // Import Divider for layout
import { Container } from '@mui/material'; // Import Container for layout
import { Box } from '@mui/material'; // Import Box for layout
import ActionAreaCard from '../components/ActionAreaCard';
import CallToAction from '../components/CallToAction'; // Import CallToAction component
import Cards from '../components/Cards'; // Import Cards 
import Servis from '../components/Servis'; // Import Servis component

const Home = () => {
    return (
        <Box sx={{ backgroundColor: '#07182a' }}>
            <Helmet>
                <title>Home</title>
                <meta name="description" content="Learn more about us on this page." />
            </Helmet>
            {/* <AppAppBar /> */}
            <Hero />
             {/* <Divider 
               sx={{ borderColor: '#dc004e' }}/> */}
            <Cards />
            <Highlights />
         
            <Servis /> 
           
            {/* <Features /> */}
            {/* <LogoCollection /> */}
            {/* <Pricing />
            <Testimonials /> */}
          
            {/* <Divider 
            sx={{ borderColor: '#dc004e' }} /> */}
            {/* <Footer /> */}
        </Box>
    );
};

export default Home;