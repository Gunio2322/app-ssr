import React from 'react';
import { Container, Box, Typography, Divider, Button, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const OfferArticle = ({
  title = "Nowoczesne Szafy Sterownicze",
  subtitle = "Kompleksowa oferta dla przemysłu",
  image = "/static/images/prefabrykacja-szaf-sterowniczych.webp",
  lead = "Oferujemy projektowanie, prefabrykację i wdrożenie szaf sterowniczych dostosowanych do indywidualnych potrzeb Twojej firmy.",
  features = [
    "Indywidualne projekty i doradztwo techniczne",
    "Wysokiej klasy komponenty i certyfikaty",
    "Szybka realizacja i profesjonalny montaż",
    "Wsparcie serwisowe i modernizacje"
  ],
  description = (
    <>
      <Typography paragraph>
        Nasze szafy sterownicze są projektowane z myślą o niezawodności, bezpieczeństwie i łatwości obsługi. Każdy projekt realizujemy kompleksowo – od koncepcji, przez wykonanie dokumentacji, prefabrykację, aż po uruchomienie i serwis.
      </Typography>
      <Typography paragraph>
        Współpracujemy z renomowanymi dostawcami komponentów, co gwarantuje najwyższą jakość i zgodność z normami branżowymi. Nasz zespół inżynierów służy wsparciem na każdym etapie realizacji zamówienia.
      </Typography>
    </>
  ),
  ctaText = "Zapytaj o ofertę",
  ctaHref = "/kontakt"
}) => (
  <Container maxWidth="md" sx={{ py: { xs: 4, sm: 8 } }}>
    <Box
      sx={{
        width: '100%',
        borderRadius: 2,
        overflow: 'hidden',
        boxShadow: 3,
        mb: 4,
      }}
    >
      <Box
        component="img"
        src={image}
        alt={title}
        sx={{
          width: '100%',
          maxHeight: 320,
          objectFit: 'cover',
          display: 'block',
        }}
      />
    </Box>
    <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
      {title}
    </Typography>
    <Typography variant="h5" color="primary" gutterBottom>
      {subtitle}
    </Typography>
    <Typography variant="h6" color="text.secondary" gutterBottom>
      {lead}
    </Typography>
    <Divider sx={{ my: 3 }} />
    <List>
      {features.map((feature, idx) => (
        <ListItem key={idx} sx={{ pl: 0 }}>
          <ListItemIcon sx={{ minWidth: 36 }}>
            <CheckCircleIcon color="primary" />
          </ListItemIcon>
          <ListItemText primary={feature} />
        </ListItem>
      ))}
    </List>
    <Box sx={{ my: 3 }}>
      {description}
    </Box>
    <Button
      variant="contained"
      color="primary"
      size="large"
      href={ctaHref}
      sx={{ mt: 2 }}
    >
      {ctaText}
    </Button>
  </Container>
);

export default OfferArticle;