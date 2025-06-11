import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { Divider } from '@mui/material';

export default function Servis() {
  return (
    <Box
      sx={{
        pt: { xs: 4, sm: 12 },
        pb: { xs: 8, sm: 16 },
        bgcolor: '#07182a',
        color: 'white',
      }}
    >
      <Container
        sx={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: { xs: 3, sm: 6 },
        }}
        maxWidth="lg"
      >
        <Box
          sx={{
            width: '100%',
            textAlign: 'left',
          }}
        >
          <Typography component="h2" variant="h4" gutterBottom>
            Poznaj nasz zakres usług w obszarze szaf sterowniczych
          </Typography>
        </Box>

        <Grid container spacing={8} sx={{ mt: 2 }}>
          {/* Wykonawstwo Szaf Sterowniczych */}
          <Grid item xs={12} md={3}>
            <Card
              sx={{
                bgcolor: '#1e1e1e00',
                color: 'white',
                borderRadius: 2,
                width: '100%',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                boxSizing: 'border-box',
                    boxShadow: '0 0 24px 12px hsla(210, 46.00%, 55.70%, 0.20)', // shadow dla całej karty
    border: '1px solid',
    borderColor: 'grey.700',
              }}
            >
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  Wykonawstwo szaf sterowniczych
                </Typography>
                <Divider sx={{ my: 2, borderColor: 'grey.600' }} />
                <Box sx={{
                  textAlign: 'left',
                  marginLeft: { xs: 0, sm: '40px' },
                  maxWidth: 700,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 1,
                }}>
                  <Box>Projektowanie i optymalizacja układów sterowania</Box>
                  <Box>Dobór wysokiej jakości komponentów</Box>
                  <Box>Profesjonalny montaż i okablowanie</Box>
                  <Box>Testowanie i uruchomienie</Box>
                  <Box>Dokumentacja powykonawcza</Box>
                </Box>
              </CardContent>
              <Box sx={{ p: 2, textAlign: 'left', }}>
                <Button
                  variant="outlined"
                  color="primary"
                  size="small"
                  sx={{
                    ml: { xs: 0, sm: 2 },
                    mt: { xs: 2, sm: 0 },
                    fontWeight: 100,
                    borderWidth: 1,
                    borderRadius: 1,
                    px: 4,
                    py: 1.5,
                    fontSize: { xs: '1rem', sm: '1.1rem' },
                    textTransform: 'none',
                  }}
                  fullWidth={true}
                >
                  Zapytaj o wykonanie szafy
                </Button>
              </Box>
            </Card>
          </Grid>

          {/* Modernizacja Szaf Sterowniczych */}
          <Grid item xs={12} md={6}>
            <Card
              sx={{
                bgcolor: '#1e1e1e00',
                color: 'white',
                borderRadius: 2,
                width: '100%',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                boxSizing: 'border-box',
                    boxShadow: '0 0 24px 12px hsla(210, 46.00%, 55.70%, 0.20)', // shadow dla całej karty
    border: '1px solid',
    borderColor: 'grey.700',
              }}
            >
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  Modernizacja szaf sterowniczych
                </Typography>
                <Divider sx={{ my: 2, borderColor: 'grey.600' }} />
                <Box sx={{
                  textAlign: 'left',
                  marginLeft: { xs: 0, sm: '40px' },
                  maxWidth: 700,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 1,
                }}>
                  <Box>Analiza istniejących systemów sterowania</Box>
                  <Box>Wymiana przestarzałych komponentów</Box>
                  <Box>Integracja nowych technologii (np. PLC, HMI)</Box>
                  <Box>Dostosowanie do nowych wymagań bezpieczeństwa</Box>
                  <Box>Optymalizacja oprogramowania sterującego</Box>
                </Box>
              </CardContent>
              <Box sx={{ p: 2, textAlign: 'left',  }}>
                <Button
                  variant="outlined"
                  color="primary"
                  size="small"
                  sx={{
                    ml: { xs: 0, sm: 2 },
                    mt: { xs: 2, sm: 0 },
                    fontWeight: 600,
                    borderWidth: 1,
                    borderRadius: 1,
                    px: 4,
                    py: 1.5,
                    fontSize: { xs: '1rem', sm: '1.1rem' },
                    textTransform: 'none',
                    
                  }}
                  fullWidth={true}
                >
                  Skonsultuj modernizację szafy
                </Button>
              </Box>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
