import React from 'react';
import { Box, Typography, List, ListItem, ListItemText } from '@mui/material';

const ContactDetails = () => {
    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: { xs: 'column', md: 'row' },
                alignItems: 'stretch', // Dopasowanie wysokości obu sekcji
                backgroundColor: 'background.paper',
                borderRadius: 2,
                boxShadow: 3,
                overflow: 'hidden',
                maxWidth: 800,
                margin: '0 auto',
                mt: 4,
            }}
        >
            {/* Sekcja tekstowa */}
            <Box
                sx={{
                    flex: 1,
                    padding: 4,
                }}
            >
                <Typography variant="h5" gutterBottom>
                    Contact Information
                </Typography>
                <List>
                    <ListItem>
                        <ListItemText
                            primary="Headquarters Address"
                            secondary="123 Main Street, Suite 400, Cityville, Country"
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary="Phone Number"
                            secondary="+1 (123) 456-7890"
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary="Email Address"
                            secondary="contact@example.com"
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary="Contact Person"
                            secondary="John Doe, Customer Support Manager"
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary="Business Hours"
                            secondary="Monday - Friday: 9:00 AM - 5:00 PM"
                        />
                    </ListItem>
                </List>
            </Box>

            {/* Sekcja obrazka */}
            <Box
                component="img"
                src="https://images.unsplash.com/photo-1742837581522-111d23b69a04?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Office"
                sx={{
                    flex: 1,
                    objectFit: 'cover',
                    width: '100%',
                    height: '80vh', // Automatyczne dopasowanie wysokości
                }}
            />
        </Box>
    );
};

export default ContactDetails;