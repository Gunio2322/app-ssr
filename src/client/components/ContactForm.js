import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Box, TextField, Button, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';

const ContactForm = () => {
    const theme = useTheme(); // Pobranie motywu aplikacji

    return (
        <>
            <Helmet>
                <title>Contact Us</title>
                <meta name="description" content="Learn more about us on this page." />
                <link rel="canonical" href="http://example.com/contact" />
            </Helmet>
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: theme.spacing(4),
                    backgroundColor: theme.palette.background.default,
                    color: theme.palette.text.primary,
                }}
            >
                <Typography variant="h4" gutterBottom>
                    Contact Us
                </Typography>
                <Typography variant="body1" gutterBottom>
                    You can reach us at contact@example.com or fill out the form below.
                </Typography>
                <Box
                    component="form"
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: theme.spacing(2),
                        width: '100%',
                        maxWidth: '400px',
                    }}
                    noValidate
                    autoComplete="off"
                >
                    <TextField
                        label="Name"
                        variant="outlined"
                        fullWidth
                        required
                    />
                    <TextField
                        label="Email"
                        variant="outlined"
                        type="email"
                        fullWidth
                        required
                    />
                    <TextField
                        label="Message"
                        variant="outlined"
                        multiline
                        rows={4}
                        fullWidth
                        required
                    />
                    <Button
                        variant="contained"
                        color="primary"
                        type="submit"
                        sx={{ alignSelf: 'center' }}
                    >
                        Submit
                    </Button>
                </Box>
            </Box>
        </>
    );
};

export default ContactForm;