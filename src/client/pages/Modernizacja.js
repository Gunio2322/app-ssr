import React from 'react';
import { Helmet } from 'react-helmet-async';

import ModernizationOffer from '../components/ModernizationOffer'; // Import your Contact component
import { Divider } from '@mui/material'; // Import Divider for layout
const Modernization = () => {
    return (
        // Using Helmet to manage the document head     
        <>
                    <Helmet>
                        <title>Oferta Modernizacji szafy sterowniczej</title>
                        <meta name="description" content="Learn more about us on this page." />
                        <link rel="canonical" href="http://enerjana.pl/modernizacja" />
                    </Helmet>
        <div>
            <Divider sx={{ margin: '50px 0' }} />
            
            <ModernizationOffer />
        </div>
        </>
    );
};

export default Modernization;