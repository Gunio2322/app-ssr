import React from 'react';
import { Container, Box, Typography, Divider, Button, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import BuildCircleIcon from '@mui/icons-material/BuildCircle';

const ModernizationOffer = ({
  title = "Modernizacja Szaf Sterowniczych",
  subtitle = "Nowe życie dla Twoich instalacji przemysłowych",
  image = "/static/images/modernizacja-szaf-sterowniczych.webp",
  lead = "Oferujemy kompleksową modernizację szaf sterowniczych – od audytu technicznego po wdrożenie nowoczesnych rozwiązań automatyki.",
  features = [
    "Audyt i analiza istniejących rozwiązań",
    "Projektowanie modernizacji pod indywidualne potrzeby",
    "Wymiana przestarzałych komponentów na nowoczesne",
    "Integracja z nowymi systemami sterowania",
    "Testy, uruchomienie i szkolenie personelu",
    "Dokumentacja powykonawcza i wsparcie serwisowe"
  ],
  description = (
    <>
      <Typography paragraph>
        Modernizacja szaf sterowniczych pozwala zwiększyć niezawodność, bezpieczeństwo i efektywność pracy maszyn oraz całych linii produkcyjnych. Dzięki zastosowaniu nowoczesnych rozwiązań automatyki przemysłowej Twoja firma zyska większą kontrolę nad procesami i możliwość integracji z systemami zarządzania produkcją.
      </Typography>
      <Typography paragraph>
        Nasz zespół przeprowadzi szczegółowy audyt techniczny, zaproponuje optymalne rozwiązania oraz zrealizuje cały proces modernizacji – od projektu po wdrożenie i szkolenie użytkowników. Gwarantujemy minimalizację przestojów i pełne bezpieczeństwo realizacji.
      </Typography>
    </>
  ),
  ctaText = "Zapytaj o modernizację",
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
            <BuildCircleIcon color="primary" />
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

export default ModernizationOffer;