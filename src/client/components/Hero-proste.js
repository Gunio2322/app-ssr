import * as React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import CallToAction from './CallToAction';

export default function Hero() {
  return (
    <Box
      id="hero"
      sx={{
        width: '100%',
        minHeight: '500px',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.default',
      }}
    >
      <Container
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          alignItems: 'center',
          justifyContent: 'center',
          py: { xs: 14, sm: 18, md: 28 },
          gap: { xs: 4, md: 8 },
        }}
      >
        {/* Lewa strona: miejsce na obrazek */}
        <Box
          sx={{
            flex: 1,
            minHeight: 320,
            display: { xs: 'none', sm: 'flex' }, // Ukryj dla mobile
            alignItems: 'center',
            justifyContent: 'center',
            mb: { xs: 4, md: 0 },
          }}
        >
          {/*  Obrazek dla desktop */}
          <Box
            component="img"
            src="/static/images/szafy-sterownicze.webp"
            alt="Szafy sterownicze"
            sx={{
              width: { xs: '100%', sm: 350, md: 500 },
              maxWidth: '100%',
              borderRadius: 3,
              boxShadow: 3,
              objectFit: 'cover',
              display: 'block',
            }}
          />
        </Box>
        {/* Prawa strona: tekst */}
        <Stack
          spacing={2}
          useFlexGap
          sx={{
            flex: 1,
            alignItems: 'flex-start',
            justifyContent: 'center',
            width: '100%',
          }}
        >
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '2.2rem', sm: '3rem', md: '4rem' },
              fontWeight: 700,
              color: '#fff',
              textShadow: '0 2px 16px #000',
            }}
          >
            Szafy Sterownicze
          </Typography>
          <Typography 
            variant="h2"
            sx={{
              fontSize: { xs: '1.2rem', sm: '2rem', md: '2.0rem' },
              color: 'primary.main',
              fontWeight: 700,
              textShadow: '0 2px 8px #000',
            }}
          >
            Wykonawstwo i Modernizacja
          </Typography>
          <Typography
            sx={{
              fontSize: { xs: '1rem', md: '1.3rem' },
              color: '#f0f0f0',
              width: '100%',
              textShadow: '0 1px 8px #000',
              display: { xs: 'block', sm: 'block' }, // Ukryj dla mobile
            }}
          >
            Zapewniamy kompleksowe usługi w zakresie projektowania, wykonania oraz modernizacji szaf sterowniczych dla przemysłu. Podnieś wydajność i bezpieczeństwo swoich systemów sterowania.
          </Typography>

                    {/* <Box
            component="img"
            src="/static/images/szafy-sterownicze-enerjana.webp"
            alt="Szafy sterownicze"
            sx={{
              width: { xs: '100%', sm: 350, md: 500 },
              maxWidth: '100%',
              borderRadius: 1,
              boxShadow: 3,
              objectFit: 'cover',
              display: { xs :'block', sm: 'none', md: 'none' }, // Pokaż tylko na mobile
            }}
            
          /> */}
          {/* Obrazek z buttonami tylko na mobile */}
          <Box sx={{ position: 'relative', width: '100%', display: { xs: 'block', sm: 'none' }, mt: 2 }}>
            <Box
              component="img"
              src="/static/images/szafy-sterownicze-enerjana.webp"
              alt="Szafy sterownicze"
              sx={{
                width: '100%',
                maxWidth: '100%',
                borderRadius: 1,
                boxShadow: 3,
                objectFit: 'cover',
                display: 'block',
              }}
            />
            <Box
              sx={{
                position: 'absolute',
                bottom: 16,
                left: 0,
                width: '100%',
                display: 'flex',
                justifyContent: 'left',
                zIndex: 2,
                 pl: 2, // Dodany padding z lewej strony
              }}
            >
              <CallToAction />
            </Box>
          </Box>

          {/* <CallToAction /> */}
        </Stack>
      </Container>
    </Box>
  );
}