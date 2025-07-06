import React from 'react';
import { Container, Box, Typography, Divider, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import GroupsIcon from '@mui/icons-material/Groups';
import HistoryEduIcon from '@mui/icons-material/HistoryEdu';
import StarRateIcon from '@mui/icons-material/StarRate';
import AboutHero from './AboutHero';

const aboutValues = [
  {
    icon: <StarRateIcon color="primary" />,
    text: "Innowacyjność – ciągłe poszukiwanie nowych technologii i rozwiązań.",
  },
  {
    icon: <StarRateIcon color="primary" />,
    text: "Jakość – najwyższa jakość komponentów i wykonania.",
  },
  {
    icon: <StarRateIcon color="primary" />,
    text: "Partnerstwo – długoterminowe relacje z klientami oparte na zaufaniu.",
  },
  {
    icon: <StarRateIcon color="primary" />,
    text: "Odpowiedzialność – pełna odpowiedzialność za każdy projekt.",
  },
];

const aboutTeam = [
  {
    icon: <GroupsIcon color="primary" />,
    text: "Wykwalifikowani inżynierowie, technicy i projektanci z bogatym doświadczeniem.",
  },
  {
    icon: <GroupsIcon color="primary" />,
    text: "Regularne szkolenia i udział w konferencjach branżowych.",
  },
  {
    icon: <GroupsIcon color="primary" />,
    text: "Synergia kompetencji pozwalająca realizować nawet najbardziej złożone projekty.",
  },
];

const aboutHistory = [
  {
    icon: <HistoryEduIcon color="primary" />,
    text: "Od skromnych początków do dynamicznie rozwijającej się firmy.",
  },
  {
    icon: <HistoryEduIcon color="primary" />,
    text: "Kluczowe momenty i kamienie milowe w rozwoju firmy.",
  },
];

const AboutDetails = () => (
  <Container maxWidth="md" sx={{ py: { xs: 4, sm: 8 } }}>
    <AboutHero />
    <Box
      sx={{
        bgcolor: 'background.paper',
        borderRadius: 2,
        boxShadow: 3,
        p: { xs: 2, sm: 4 },
        mt: 4,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <InfoOutlinedIcon color="primary" sx={{ fontSize: 32, mr: 1 }} />
        <Typography variant="h4" component="h2" sx={{ fontWeight: 700 }}>
          Kim jesteśmy?
        </Typography>
      </Box>
      <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
        Od lat wspieramy polski przemysł, dostarczając innowacyjne i niezawodne rozwiązania w zakresie automatyki i sterowania. Nasza firma to połączenie doświadczenia, wiedzy technicznej i prawdziwej pasji do tworzenia systemów, które realnie zwiększają wydajność i bezpieczeństwo produkcji.
      </Typography>
      <Divider sx={{ my: 3 }} />
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
        Nasze wartości
      </Typography>
      <List dense>
        {aboutValues.map((item, idx) => (
          <ListItem key={idx} sx={{ pl: 0 }}>
            <ListItemIcon sx={{ minWidth: 32 }}>{item.icon}</ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItem>
        ))}
      </List>
      <Divider sx={{ my: 3 }} />
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
        Nasz zespół
      </Typography>
      <List dense>
        {aboutTeam.map((item, idx) => (
          <ListItem key={idx} sx={{ pl: 0 }}>
            <ListItemIcon sx={{ minWidth: 32 }}>{item.icon}</ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItem>
        ))}
      </List>
      <Divider sx={{ my: 3 }} />
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
        Nasza historia
      </Typography>
      <List dense>
        {aboutHistory.map((item, idx) => (
          <ListItem key={idx} sx={{ pl: 0 }}>
            <ListItemIcon sx={{ minWidth: 32 }}>{item.icon}</ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItem>
        ))}
      </List>
    </Box>
  </Container>
);

export default AboutDetails;