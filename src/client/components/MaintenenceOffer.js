import React from 'react';
import { Container, Box, Typography, Divider, Button, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import EngineeringIcon from '@mui/icons-material/Engineering';

const MaintenanceOffer = ({
  title = "Utrzymanie Ruchu",
  subtitle = "Bezpieczeństwo i ciągłość produkcji w Twojej firmie",
  image = "/static/images/serwis-i-urzymanie-ruchu.webp",
  lead = "Zapewniamy kompleksowe usługi utrzymania ruchu maszyn i urządzeń przemysłowych – od prewencji po szybkie usuwanie awarii.",
  features = [
    "Regularne przeglądy i konserwacje maszyn",
    "Szybka diagnostyka i naprawa awarii",
    "Modernizacje i optymalizacja pracy urządzeń",
    "Stały nadzór techniczny i monitoring",
    "Wsparcie 24/7 oraz zdalna pomoc techniczna",
    "Szkolenia dla personelu utrzymania ruchu"
  ],
  description = (
    <>
      <Typography paragraph>
        Nasze usługi utrzymania ruchu pozwalają zminimalizować ryzyko przestojów produkcyjnych i zwiększyć efektywność pracy zakładu. Działamy zarówno w trybie interwencyjnym, jak i w ramach stałych umów serwisowych.
      </Typography>
      <Typography paragraph>
        Doświadczony zespół inżynierów i techników szybko reaguje na zgłoszenia, przeprowadza szczegółowe analizy oraz wdraża skuteczne rozwiązania. Oferujemy także doradztwo w zakresie modernizacji i optymalizacji procesów produkcyjnych.
      </Typography>
    </>
  ),
  ctaText = "Zapytaj o ofertę utrzymania ruchu",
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
            <EngineeringIcon color="primary" />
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
export default MaintenanceOffer;