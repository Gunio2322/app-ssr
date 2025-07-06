import React from 'react';
import { Helmet } from 'react-helmet-async';

import OfferArticle from '../components/OfferArticle'; // Import your Contact component
import { Divider } from '@mui/material'; // Import Divider for layout
const Prefabrication = () => {
    return (
        // Using Helmet to manage the document head     
        <>
                    <Helmet>
                        <title>Oferta</title>
                        <meta name="description" content="Learn more about us on this page." />
                        <link rel="canonical" href="http://enerjana.pl/prefabrykacja" />
                    </Helmet>
        <div>
            <Divider sx={{ margin: '50px 0' }} />
            
            <OfferArticle />
        </div>
        </>
    );
};

export default Prefabrication;