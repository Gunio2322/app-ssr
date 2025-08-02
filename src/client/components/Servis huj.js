import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Divider from '@mui/material/Divider';
import BuildCircleIcon from '@mui/icons-material/BuildCircle';
import SettingsInputComponentIcon from '@mui/icons-material/SettingsInputComponent';

const services = [
  {
    icon: <SettingsInputComponentIcon color="primary" sx={{ fontSize: 40 }} />,
    title: "Wykonawstwo szaf sterowniczych",
    description: "Kompleksowe projektowanie, montaż i uruchomienie szaf sterowniczych dla przemysłu.",
    features: [
      "Projektowanie i optymalizacja układów sterowania",
      "Dobór wysokiej jakości komponentów",
      "Profesjonalny montaż i okablowanie",
      "Testowanie i uruchomienie",
      "Dokumentacja powykonawcza"
    ],
    button: {
      text: "Zapytaj o wykonanie szafy",
      href: "/kontakt"
    }
  },
  {
    icon: <BuildCircleIcon color="primary" sx={{ fontSize: 40 }} />,
    title: "Modernizacja szaf sterowniczych",
    description: "Unowocześnianie istniejących systemów sterowania, wymiana komponentów i integracja nowych technologii.",
    features: [
      "Analiza istniejących systemów sterowania",
      "Wymiana przestarzałych komponentów",
      "Integracja nowych technologii (np. PLC, HMI)",
      "Dostosowanie do nowych wymagań bezpieczeństwa",
      "Optymalizacja oprogramowania sterującego"
    ],
    button: {
      text: "Skonsultuj modernizację szafy",
      href: "/kontakt"
    }
  }
];

export default function Servis() {
  return (
    <Box
      sx={{
        width: '100%',
        pt: { xs: 4, sm: 10 },
        pb: { xs: 8, sm: 14 },
        bgcolor: '#07182a',
        color: 'white',
      }}
    >
      <Container
        sx={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: { xs: 3, sm: 6 },
        }}
        maxWidth="lg"
      >
        <Typography
          component="h2"
          variant="h4"
          gutterBottom
          sx={{
            fontWeight: 700,
            mb: 2,
            textAlign: 'left',
            width: '100%',
            color: 'white',
            letterSpacing: 1,
          }}
        >
          Poznaj nasz zakres usług w obszarze szaf sterowniczych
        </Typography>

        <Grid
          container
          spacing={4}
          sx={{
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: 'stretch',
            justifyContent: 'center',
          }}
        >
          {services.map((service, idx) => (
            <Grid item xs={12} md={6} key={idx}>
              <Card
                sx={{
                  bgcolor: 'background.paper',
                  color: 'text.primary',
                  borderRadius: 2,
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'stretch',
                  boxShadow: 3,
                  border: '1px solid',
                  borderColor: 'grey.700',
                  transition: 'box-shadow 0.2s',
                  '&:hover': { boxShadow: 6 },
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: 'primary.main',
                    minWidth: 80,
                    borderTopLeftRadius: 8,
                    borderBottomLeftRadius: 8,
                  }}
                >
                  {service.icon}
                </Box>
                <CardContent
                  sx={{
                    flexGrow: 1,
                    p: 3,
                    width: '100%',
                    flexBasis: 0,
                    minWidth: 0,
                  }}
                >
                  <Typography variant="h5" sx={{ fontWeight: 600, color: 'primary.main' }} gutterBottom>
                    {service.title}
                  </Typography>
                  <Divider sx={{ my: 2, borderColor: 'grey.300' }} />
                  <Typography variant="subtitle1" color="primary" sx={{ mb: 1 }}>
                    {service.description}
                  </Typography>
                  <Box
                    component="ul"
                    sx={{
                      textAlign: 'left',
                      pl: 3,
                      mb: 2,
                      color: 'text.secondary',
                    }}
                  >
                    {service.features.map((feature, i) => (
                      <li key={i}>{feature}</li>
                    ))}
                  </Box>
                  <Button
                    variant="contained"
                    color="primary"
                    size="medium"
                    href={service.button.href}
                    sx={{
                      fontWeight: 600,
                      borderRadius: 1,
                      px: 4,
                      py: 1.5,
                      fontSize: { xs: '1rem', sm: '1.1rem' },
                      textTransform: 'none',
                      mt: 2,
                    }}
                    fullWidth
                  >
                    {service.button.text}
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
