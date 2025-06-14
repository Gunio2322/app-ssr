import React from 'react';
import { Helmet } from 'react-helmet-async';
import ContactForm from '../components/ContactForm'; // Import your Contact component
import ContaktDetails from '../components/ContactDetails'; // Import your Contact component
import { Divider } from '@mui/material'; // Import Divider for layout
const Contact = () => {
    return (
        // Using Helmet to manage the document head     
        <>
                    <Helmet>
                        <title>Contact Us srus</title>
                        <meta name="description" content="Learn more about us on this page." />
                        <link rel="canonical" href="http://enerjana.pl/kontakt" />
                    </Helmet>
        <div>
            <Divider sx={{ margin: '50px 0' }} />
            
            
            <ContaktDetails />
<ContactForm />
        </div>
        </>
    );
};

export default Contact;