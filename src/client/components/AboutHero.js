import React from 'react';
import { Box, Typography } from '@mui/material';

const AboutHero = () => (
  <Box
    sx={{
      position: 'relative',
      width: '100%',
      maxWidth: { xs: '100%', sm: '100%' },
      margin: { xs: '16px 0', sm: '32px auto' },
      borderRadius: 2,
      boxShadow: 3,
      overflow: 'hidden',
      minHeight: { xs: 280, sm: 350 },
    }}
  >
    {/* Obrazek dla urządzeń mobilnych */}
    <Box
      component="img"
      src="/static/images/o-firmie-enerjana-mariusz-gluszcz.webp"
      alt="O firmie Enerjana"
      role="img"
      aria-label="O firmie Enerjana"
      sx={{
        width: '100%',
        height: { xs: '100vh', sm: '100vh' },
        objectFit: 'cover',
        display: { xs: 'block', sm: 'none' },
        filter: 'brightness(0.7)',
      }}
    />

      <Box
        component="img"
        src="/static/images/o-firmie-enerjana.webp"
        alt="O firmie Enerjana"
        role="img"
        aria-label="O firmie Enerjana"
        sx={{
        width: '100%',
        height: { xs: '100vh', sm: '100vh' },
        objectFit: 'cover',
        display: { xs: 'none', sm: 'block' },
        filter: 'brightness(0.7)',
        }}
      />
      <Box
        sx={{
        position: 'absolute',
        bottom: 0, // przesuwa box na dół
        left: 0,
        width: '100%',
        height: 'auto',
        color: '#fff',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end', // tekst na dole
        alignItems: { xs: 'flex-start', sm: 'flex-start' },
        p: { xs: 2, sm: 3 },
        textShadow: '0 2px 8px rgba(0,0,0,0.7)',
        pb: { xs: 14, sm: 26 }, // dodatkowy padding od dołu
        }}
      >
        <Typography
        variant="h1"
        sx={{
          textAlign: { xs: 'left', sm: 'left' },
          fontSize: { xs: '3rem', sm: '6rem' },
          fontWeight: 700,
          mb: 1,
          // mt: { xs: 2, sm: 2 },
        }}
      >
        Kim Jesteśmy?
      </Typography>
      <Typography
        variant="h4"
        sx={{
          color:'#4fa3e3',
          textAlign: { xs: 'left', sm: 'left' },
          fontSize: { xs: '1rem', sm: '1.3rem' },
          mb: 1,
        }}
      >
        Pasja, doświadczenie i precyzja w automatyce przemysłowej
      </Typography>
      <Typography
      variant='h2'
        sx={{
          textAlign: { xs: 'left', sm: 'left' },
          fontSize: { xs: '1.5rem', sm: '2rem' },
          maxWidth: { xs: '95%', sm: '80%' },
        }}
      >
Naszą misją jest bycie zaufanym partnerem dla firm poszukujących profesjonalnych szaf sterowniczych oraz kompleksowych usług automatyki przemysłowej.
      </Typography>
    </Box>
  </Box>
);

export default AboutHero;