import React from 'react';
      
import Typography from '@mui/material/Typography';

export default function Description() {


    return (       
                  <Typography
            sx={{
              fontSize: { xs: '1rem', md: '1.3rem' },
              color: '#fff', // Zmieniono kolor na ciemniejszy dla lepszej widoczności
              width: '100%',
              textShadow: '0 1px 8px #fff', // Zmieniono cień na jaśniejszy
              display: { xs: 'block', sm: 'block' }, // Wyświetlaj na wszystkich rozmiarach
            }}
          >
            Zapewniamy kompleksowe usługi w zakresie projektowania, wykonania oraz modernizacji szaf sterowniczych dla przemysłu. Podnieś wydajność i bezpieczeństwo swoich systemów sterowania.
          </Typography>
    );
}    