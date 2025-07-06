import React from 'react';
import { Helmet } from 'react-helmet-async';

import Offerts from '../components/Offerts'; // Import your Contact component
import { Divider } from '@mui/material'; // Import Divider for layout
const Modernization = () => {
    return (
        // Using Helmet to manage the document head     
        <>
                    <Helmet>
                        <title>Nasa oferta</title>
                        <meta name="description" content="Learn more about us on this page." />
                        <link rel="canonical" href="http://enerjana.pl/modernizacja" />
                    </Helmet>
        <div>
            <Divider sx={{ margin: '50px 0' }} />
            
            <Offerts />
        </div>
        </>
    );
};

export default Modernization;