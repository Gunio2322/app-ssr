import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Divider from '@mui/material/Divider';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

export default function Servis() {
  // Umożliwia edycję stylów dla mobile, tablet i desktop przez sx z breakpoints
  return (
    <Box
      sx={{
        width: '100%',
        pt: { xs: 4, sm: 8, md: 12 },
        pb: { xs: 6, sm: 12, md: 16 },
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
          gap: { xs: 2, sm: 4, md: 6 },
        }}
        maxWidth="lg"
      >
        <Box
          sx={{
            width: '100%',
            textAlign: { xs: 'left', sm: 'left' },
            px: { xs: 1, sm: 0 },
          }}
        >
          <Typography component="h3" variant="h4" gutterBottom>
            Poznaj nasz zakres usług w obszarze wykonania i modernizacji istniejących szaf sterowniczych
          </Typography>
        </Box>
        <Box
          sx={{
            width: '100%',
            textAlign: { xs: 'left', sm: 'left' },
            fontSize: { xs: '0.85rem', sm: '1rem', md: '1.1rem' },
            lineHeight: { xs: 1.2, sm: 1.5, md: 1.7 },
            color: 'text.secondary',
            mb: { xs: 2, sm: 4 },
            fontWeight: 400,
            // maxWidth: '800px',
            // mx: 'auto',
            px: { xs: 2, sm: 0 },
          }}
        >
          <Typography component="h4" gutterBottom>
            Specjalizujemy się w tworzeniu nowoczesnych szaf sterowniczych dopasowanych do Twoich indywidualnych potrzeb i specyfikacji projektu. Nasz proces obejmuje:
          </Typography>
        </Box>

        <Grid
          container
          spacing={{ xs: 2, sm: 4 }}
          sx={{
            mt: { xs: 1, sm: 2 },
            justifyContent: 'center',
            alignItems: 'stretch',
          }}
        >
          {/* Wykonawstwo Szaf Sterowniczych */}
          <Grid item xs={12} md={6}>
            <Card
              sx={{
                // bgcolor: '#07182a',
                backgroundImage: 'none',
                backgroundColor: '#07182a',
                color: '#fff',
                borderRadius: 1,
                width: '100%',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: 3,
                alignItems: 'stretch',
                justifyContent: 'center',
                }}
              >

              <Box
                sx={{
                width: '100%',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                pt: { xs: 2, sm: 3 },
                pb: { xs: 2, sm: 3 },
                }}
              >
                <img
                src={
                  typeof window !== 'undefined' && window.matchMedia('(max-width:600px)').matches
                  ? '/static/images/montaz-szafy-sterowniczej.webp'
                  : '/static/images/montaz-nowej-szafy-sterowniczej.webp'
                }
                alt="Montaż szafy sterowniczej"
                style={{
                  maxWidth: '100%',
                  height: 'auto',
                  borderRadius: 8,
                  boxShadow: '0 4px 24px rgba(0,0,0,0.15)',
                }}
                loading="lazy"
                />
              </Box>

                <CardContent sx={{ flexGrow: 1, width: '100%' }}>
                <Typography
                  variant="h5"
                  sx={{
                  fontWeight: 600,
                  color: '#fff',
                  fontSize: { xs: '1.1rem', sm: '1.25rem', md: '1.5rem' },
                  }}
                  gutterBottom
                >
                  Wykonawstwo szaf sterowniczych
                </Typography>
                <Divider sx={{ my: 2, borderColor: 'grey.300' }} />
                <Box
                  component="ul"
                  sx={{
                  textAlign: 'left',
                  pl: 0,
                  mb: 2,
                  color: 'text.secondary',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 5,
                  fontSize: { xs: '0.9rem', sm: '1rem', md: '1.05rem' },
                  }}
                >
                  {/* ...lista bez zmian... */}
                  <li style={{ display: 'flex', alignItems: 'flex-start', listStyle: 'none', marginLeft: 0 }}>
                    <CheckCircleIcon color="primary" sx={{ mr: 1 }} />
                    Projektowanie i optymalizacja układów sterowania: Tworzymy efektywne i niezawodne schematy elektryczne oraz układy sterowania. Przywiązujemy wagę do ergonomii i łatwości serwisowania, co przekłada się na długotrwałą i bezproblemową eksploatację. Projektujemy rozwiązania zarówno dla prostych aplikacji, jak i złożonych systemów automatyki przemysłowej.
                  </li>
                  <li style={{ display: 'flex', alignItems: 'flex-start', listStyle: 'none', marginLeft: 0 }}>
                    <CheckCircleIcon color="primary" sx={{ mr: 1 }} />
                    Dobór wysokiej jakości komponentów: Korzystamy wyłącznie ze sprawdzonych podzespołów renomowanych producentów, co gwarantuje trwałość, niezawodność i bezpieczeństwo działania szaf. Wybieramy komponenty optymalne pod kątem wydajności, kosztów i dostępności serwisu, takie jak sterowniki PLC, przekaźniki, zasilacze czy elementy zabezpieczające.
                  </li>
                  <li style={{ display: 'flex', alignItems: 'flex-start', listStyle: 'none', marginLeft: 0 }}>
                    <CheckCircleIcon color="primary" sx={{ mr: 1 }} />
                    Profesjonalny montaż i okablowanie: Dbamy o precyzję montażu oraz estetykę okablowania, zgodnie z obowiązującymi normami branżowymi i przepisami bezpieczeństwa. Każdy przewód jest odpowiednio oznaczony i ułożony, co ułatwia późniejsze diagnostykę i konserwację. Stosujemy techniki montażu, które zapewniają maksymalną niezawodność połączeń.
                  </li>
                  <li style={{ display: 'flex', alignItems: 'flex-start', listStyle: 'none', marginLeft: 0 }}>
                    <CheckCircleIcon color="primary" sx={{ mr: 1 }} />
                    Testowanie i uruchomienie: Każda wykonana przez nas szafa sterownicza jest poddawana rygorystycznym testom funkcjonalnym i bezpieczeństwa jeszcze przed opuszczeniem naszej pracowni. Następnie przeprowadzamy rozruch systemu u klienta, zapewniając jego pełną integrację z istniejącą infrastrukturą i optymalne działanie w warunkach rzeczywistych.
                  </li>
                  <li style={{ display: 'flex', alignItems: 'flex-start', listStyle: 'none', marginLeft: 0 }}>
                    <CheckCircleIcon color="primary" sx={{ mr: 1 }} />
                    Dokumentacja powykonawcza: Zapewniamy kompletną i czytelną dokumentację powykonawczą, która zawiera schematy elektryczne, listy komponentów, instrukcje obsługi oraz protokoły testów. Dzięki temu masz pełny wgląd w budowę i działanie szafy, co jest kluczowe dla serwisu i ewentualnych przyszłych modyfikacji.
                  </li>
                </Box>
                <Button
                  variant="outlined"
                  color="secondary"
                  size="small"
                  sx={{
                    ml: { xs: 0, sm: 2 },
                    mt: { xs: 2, sm: 0 },
                  }}
                  component="a"
                  href="/oferta/servis-i-utrzymanie-ruchu"
                >
                  Sczegóły
                </Button>
              </CardContent>
            </Card>
          </Grid>

          {/* Modernizacja Szaf Sterowniczych */}
          <Grid item xs={12} md={6}>
            <Card
              sx={{
                              backgroundImage: 'none',
                backgroundColor: '#07182a',
                color: '#fff',
                borderRadius: 1,
                width: '100%',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: 3,
                alignItems: 'stretch',
                justifyContent: 'center',
              }}
            >

            <Box
              sx={{
                width: '100%',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                pt: { xs: 2, sm: 3 },
                pb: { xs: 2, sm: 3 },
              }}
            >
              <img
                src="/static/images/modernizacja-szafy-sterowniczej.webp"
                alt="Szafa sterownicza"
                style={{
                  maxWidth: '100%',
                  height: 'auto',
                  borderRadius: 8,
                  boxShadow: '0 4px 24px rgba(0,0,0,0.15)',
                }}
                loading="lazy"
              />
            </Box>



              <CardContent sx={{ flexGrow: 1, width: '100%' }}>
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 600,
                    color: 'primary.main',
                    fontSize: { xs: '1.1rem', sm: '1.25rem', md: '1.5rem' },
                  }}
                  gutterBottom
                >
                  Modernizacja szaf sterowniczych
                </Typography>
                <Divider sx={{ my: 2, borderColor: 'grey.300' }} />
                <Box
                  component="ul"
                  sx={{
                    textAlign: 'left',
                    pl: 0,
                    mb: 2,
                    color: 'text.secondary',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 5,
                    fontSize: { xs: '0.9rem', sm: '1rem', md: '1.05rem' },
                  }}
                >
                  {/* ...lista bez zmian... */}
                  <li style={{ display: 'flex', alignItems: 'flex-start', listStyle: 'none', marginLeft: 0 }}>
                    <CheckCircleIcon color="primary" sx={{ mr: 1, mb: 3 }} />
                    Analiza istniejących systemów sterowania: Przeprowadzamy szczegółową audyt obecnego stanu szaf, identyfikując przestarzałe elementy, potencjalne problemy z bezpieczeństwem oraz obszary, w których można wprowadzić ulepszenia technologiczne. Ocena obejmuje zarówno hardware, jak i oprogramowanie sterujące.
                  </li>
                  <li style={{ display: 'flex', alignItems: 'flex-start', listStyle: 'none', marginLeft: 0 }}>
                    <CheckCircleIcon color="primary" sx={{ mr: 1 }} />
                    Wymiana przestarzałych komponentów: Zastępujemy zużyte lub wycofane z produkcji elementy nowymi, wydajniejszymi i łatwiej dostępnymi częściami. Może to obejmować przekaźniki, sterowniki, czujniki czy elementy wykonawcze, co znacząco poprawia niezawodność i stabilność działania systemu.
                  </li>
                  <li style={{ display: 'flex', alignItems: 'flex-start', listStyle: 'none', marginLeft: 0 }}>
                    <CheckCircleIcon color="primary" sx={{ mr: 1 }} />
                    Integracja nowych technologii: Wdrażamy innowacyjne rozwiązania, takie jak programowalne sterowniki logiczne (PLC), panele operatorskie (HMI) z intuicyjnym interfejsem, systemy wizualizacji SCADA czy zdalny dostęp. Integracja ta zwiększa automatyzację, kontrolę i elastyczność systemu sterowania.
                  </li>
                  <li style={{ display: 'flex', alignItems: 'flex-start', listStyle: 'none', marginLeft: 0 }}>
                    <CheckCircleIcon color="primary" sx={{ mr: 1 }} />
                    Dostosowanie do nowych wymagań bezpieczeństwa: Aktualizujemy szafy sterownicze, aby spełniały najnowsze normy bezpieczeństwa maszyn (np. EN ISO 13849). Wprowadzamy zabezpieczenia awaryjne, systemy blokad oraz dodatkowe środki ochronne, minimalizując ryzyko wypadków i awarii, co jest kluczowe w przemyśle.
                  </li>
                  <li style={{ display: 'flex', alignItems: 'flex-start', listStyle: 'none', marginLeft: 0 }}>
                    <CheckCircleIcon color="primary" sx={{ mr: 1 }} />
                    Optymalizacja oprogramowania sterującego: Uaktualniamy i optymalizujemy istniejące oprogramowanie sterowników PLC oraz paneli HMI. Poprawiamy logikę sterowania, algorytmy PID i interfejsy użytkownika, co prowadzi do zwiększenia wydajności procesów, zmniejszenia zużycia energii i poprawy ergonomii pracy operatorów.
                  </li>
                </Box>
                <Button
                  variant="outlined"
                  color="secondary"
                  size="small"
                  sx={{
                    ml: { xs: 0, sm: 2 },
                    mt: { xs: 2, sm: 0 },
                  }}
                  component="a"
                  href="/oferta/servis-i-utrzymanie-ruchu"
                >
                  Sczegóły
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
