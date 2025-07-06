import React from 'react';
import { Container, Box, Typography, Divider, Button, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import MemoryIcon from '@mui/icons-material/Memory';

const PlcProgrammingOffer = ({
  title = "Programowanie i Diagnostyka Sterowników PLC",
  subtitle = "Automatyzacja i niezawodność procesów przemysłowych",
  image = "/static/images/programowanie-sterownikow-plc.webp",
  lead = "Specjalizujemy się w programowaniu, diagnostyce i modernizacji sterowników PLC dla różnych branż przemysłowych.",
  features = [
    "Tworzenie i optymalizacja programów PLC (Siemens, Allen-Bradley, Omron, Schneider i inne)",
    "Diagnostyka i usuwanie awarii systemów sterowania",
    "Modernizacja i rozbudowa istniejących aplikacji PLC",
    "Integracja PLC z systemami SCADA, HMI i MES",
    "Szkolenia z obsługi i programowania sterowników PLC",
    "Wsparcie serwisowe i zdalna pomoc techniczna"
  ],
  description = (
    <>
      <Typography paragraph>
        Nasz zespół posiada wieloletnie doświadczenie w programowaniu sterowników PLC oraz wdrażaniu rozwiązań automatyki przemysłowej. Oferujemy kompleksowe usługi – od analizy potrzeb, przez projektowanie i wdrożenie, aż po serwis i wsparcie techniczne.
      </Typography>
      <Typography paragraph>
        Zapewniamy szybkie reagowanie na zgłoszenia, profesjonalną diagnostykę usterek oraz optymalizację istniejących programów. Dzięki naszym usługom Twoje linie produkcyjne będą działać sprawnie, bezpiecznie i efektywnie.
      </Typography>
    </>
  ),
  ctaText = "Zapytaj o programowanie PLC",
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
            <MemoryIcon color="primary" />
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

export default PlcProgrammingOffer;