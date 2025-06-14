import * as React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import CallToAction from './CallToAction';
import Cards from './Cards';

export default function Hero() {
  return (
    <Box
      id="hero"
      sx={{
        width: '100%',
        height: '100vh',
        minHeight: '500px',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        backgroundImage: `
          linear-gradient(rgba(7, 8, 8, 0.6), rgb(12 53 115 / 56%)),
          url(/static/images/test1.webp)
        `,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <Container
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'left',
          pt: { xs: 14, sm: 20, md: 28 }, // zwiększony padding-top dla desktop
          pb: { xs: 8, sm: 12 },
          flex: 1,
        }}
      >
        <Stack
          spacing={2}
          useFlexGap
          sx={{
            alignItems: 'left',
            justifyContent: 'left',
            width: { xs: '100%', sm: '70%' },
          }}
        >
          <Typography
            variant="h1"
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: 'left',
              fontSize: { xs: '3rem', sm: '7rem' },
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
              fontSize: { xs: '2rem', sm: '2rem', md: '3rem' },
              color: 'primary.main',
              textAlign: { sm:'left', md: 'left' }, 
              fontWeight: 700,
              textShadow: '0 2px 8px #000',
            }}
          >
            Wykonawstwo i Modernizacja
          </Typography>
          <Typography
            sx={{
              fontSize: { sm: '1rem', md: '1.3rem' },
              textAlign: { sm:'left', md: 'left' }, 
              color: '#f0f0f0',
              width: { sm: '100%', md: '100%' },
              textShadow: '0 1px 8px #000',
            }}
          >
            Zapewniamy kompleksowe usługi w zakresie projektowania, wykonania oraz modernizacji szaf sterowniczych dla przemysłu. Podnieś wydajność i bezpieczeństwo swoich systemów sterowania.
          </Typography>
        </Stack>
        <CallToAction />
        {/* <Cards /> */}
      </Container>
    </Box>
  );
}
