import React from 'react';
import { Helmet } from 'react-helmet-async';

import PlcProgrammingOffer from '../components/PlcProgrammingOffer'; // Import your Contact component
import { Divider } from '@mui/material'; // Import Divider for layout
const Plc = () => {
    return (
        // Using Helmet to manage the document head     
        <>
                    <Helmet>
                        <title>Oferta programowania i diagnostyki sterowników PLC</title>
                        <meta name="description" content="Learn more about us on this page." />
                        <link rel="canonical" href="http://enerjana.pl/modernizacja" />
                    </Helmet>
        <div>
            <Divider sx={{ margin: '50px 0' }} />
            
            <PlcProgrammingOffer />
        </div>
        </>
    );
};

export default Plc;