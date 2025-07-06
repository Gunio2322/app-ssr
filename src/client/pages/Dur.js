import React from 'react';
import { Helmet } from 'react-helmet-async';

import MaintenanceOffer from '../components/MaintenenceOffer'; // Import your Contact component
import { Divider } from '@mui/material'; // Import Divider for layout
const DurDiagnostic = () => {
    return (
        // Using Helmet to manage the document head     
        <>
                    <Helmet>
                        <title>Utrzymanie ruch i diagnostyka</title>
                        <meta name="description" content="Learn more about us on this page." />
                        <link rel="canonical" href="http://enerjana.pl/urzymanie-ruchu" />
                    </Helmet>
        <div>
            <Divider sx={{ margin: '50px 0' }} />
            <MaintenanceOffer />
         
        </div>
        </>
    );
};

export default DurDiagnostic;