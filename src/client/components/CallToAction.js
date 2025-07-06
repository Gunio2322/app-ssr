import React from 'react';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';

export default function CallToAction() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        justifyContent: { xs: 'flex-start', sm: 'flex-start' },
        alignItems: { xs: 'flex-start', sm: 'center' },
        height: '20vh',
        gap: { xs: 2, sm: 0 },
        py: { xs: 4, sm: 0 },
      }}
    >
      <Button
        variant="contained"
        color="primary"
        // size="large"
        sx={{
             size:{ xs:"large" , sm:"medium", sm:"small"}
        }}
        component="a"
        href="/oferta"
      >
        Nasza oferta usług
      </Button>
      <Button
        variant="outlined"
        color="secondary"
       
        sx={{
          ml: { xs: 0, sm: 2 },
          mt: { xs: 2, sm: 0 },
           size:{ xs:"large" , sm:"medium", sm:"small"}
        }}
        component="a"
        href="/kontakt"
      >
        Zapytaj o wycenę
      </Button>
    </Box>
  );
}