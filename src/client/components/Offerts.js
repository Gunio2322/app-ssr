import React from 'react';
import { Container, Box, Typography, List, ListItem, ListItemIcon, ListItemText, Link, Divider } from '@mui/material';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

const offers = [
  {
    title: "Modernizacja Szaf Sterowniczych",
    description: "Nowoczesne rozwiązania, audyt, projekt i wdrożenie modernizacji szaf sterowniczych.",
    link: "/oferta/modernizacja-szaf",
  },
  {
    title: "Prefabrykacja Szaf Sterowniczych",
    description: "Projektowanie i prefabrykacja szaf sterowniczych dopasowanych do potrzeb Twojej firmy.",
    link: "/oferta/szafy-sterownicze",
  },
  {
    title: "Programowanie i Diagnostyka PLC",
    description: "Programowanie, diagnostyka i modernizacja sterowników PLC dla przemysłu.",
    link: "/oferta/programowanie-plc",
  },
  {
    title: "Utrzymanie Ruchu",
    description: "Kompleksowe usługi utrzymania ruchu maszyn i urządzeń przemysłowych.",
    link: "/oferta/utrzymanie-ruchu",
  },
];

const Offerts = () => (
  <Container maxWidth="md" sx={{ py: { xs: 4, sm: 8 } }}>
    <Typography variant="h4" component="h1" align="left" gutterBottom sx={{ fontWeight: 700 }}>
      Oferta firmy Enerjana – automatyka przemysłowa, szafy sterownicze, PLC, utrzymanie ruchu
    </Typography>
    <Typography variant="body1" align="left" color="text.secondary" sx={{ mb: 4 }}>
      Oferujemy kompleksowe rozwiązania dla przemysłu: od projektowania i prefabrykacji szaf sterowniczych, przez modernizacje i programowanie sterowników PLC, aż po profesjonalne utrzymanie ruchu. Nasze usługi są skierowane do firm produkcyjnych, zakładów przemysłowych oraz integratorów automatyki. Sprawdź szczegóły każdej oferty i przekonaj się, jak możemy wesprzeć Twój biznes!
    </Typography>
    <Divider sx={{ mb: 4 }} />
    <List>
      {offers.map((offer, idx) => (
        <ListItem
          key={idx}
          alignItems="flex-start"
          sx={{
            mb: 2,
            borderRadius: 2,
            bgcolor: 'background.paper',
            boxShadow: 2,
            transition: 'box-shadow 0.2s',
            '&:hover': { boxShadow: 6, bgcolor: 'action.hover' },
          }}
        >
          <ListItemIcon sx={{ minWidth: 40, mt: 0.5 }}>
            <ArrowForwardIosIcon color="primary" />
          </ListItemIcon>
          <ListItemText
            primary={
              <Link href={offer.link} underline="hover" color="primary" sx={{ fontWeight: 600, fontSize: '1.15rem' }}>
                {offer.title}
              </Link>
            }
            secondary={
              <Typography variant="body2" color="text.secondary">
                {offer.description}
              </Typography>
            }
          />
        </ListItem>
      ))}
    </List>
  </Container>
);

export default Offerts