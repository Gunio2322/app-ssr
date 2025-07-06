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
                    Informacje kontaktowe
                </Typography>
                <List>
                                      <ListItem>
                        <ListItemText
                            primary="Nazwa firmy"
                            secondary="FHU Enerjana Mariusz Głuszcz"
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary="Siedziba firmy"
                            secondary="Cielądz 42a, 96-214 Cielądz, Polska"
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary="Telefon"
                            secondary="+48 792 425 411"
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary="Email Address"
                            secondary="enerjana2@gmail.com"
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary="Osoba kontaktowa"
                            secondary="mariusz Głuszcz, Customer Support Manager"
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary="Godziny pracy"
                            secondary="Poniedziałek - Piątek: 8:00 - 16:00"
                        />
                    </ListItem>
                </List>
            </Box>

            {/* Sekcja obrazka */}
            <Box
                component="img"
                src="/static/images/kontakt-enerjana.webp"
                alt="kontakt z firmą enerjana"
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