import * as React from 'react';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { Container, Box } from '@mui/material';

export default function Cards() {
  return (
    <Container
      maxWidth={false}
      sx={{
        backgroundimage: 'url(/images/test1.webp)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        py: { xs: 12, sm: 20 },
        gap: { xs: 12, sm: 6 },

      }}
    >

      {/* Karty usług */}
<Box
  sx={{
    display: 'flex',
    flexDirection: { xs: 'column', md: 'row' }, // Dodano flexDirection dla responsywności
    flexWrap: 'wrap',
    gap: { xs: 6, sm: 6, md: 6 }, // Ustawienie odstępów między kartami,
    justifyContent: 'center',
    alignItems: { xs: 'center', md: 'stretch' }, // <-- dodano wyśrodkowanie na mobile
    width: '100%',
  }}
>
        {/* Karta 1 */}
<Card
  sx={{
    maxWidth: 280,
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    position: 'relative',
    overflow: 'hidden',
    boxShadow: '0 0 24px 12px hsla(210, 46.00%, 55.70%, 0.20)', // shadow dla całej karty
    border: '1px solid',
    borderColor: 'grey.700',
    '&::before': {
      content: '""',
      position: 'absolute',
      inset: 0,
      zIndex: 1,
      pointerEvents: 'none',
      background: 'linear-gradient(rgba(20, 30, 50, 0.75), rgba(9, 119, 245, 0.45))',
    },
  }}
>
 <CardMedia 
   component="img"
  alt="Oprogramowanie PLC"
  image="/static/images/prefabrykacja-szaf-sterowniczych.png"
  sx={{
    position: 'relative',
    zIndex: 0,
    width: '100%',
    height: 260, // wysokość karty, możesz dostosować np. 180 lub 200
    objectFit: 'cover', // obrazek wypełnia całą szerokość i wysokość, nie jest rozciągnięty
    objectPosition: 'center',
    }}
  />
        <CardContent sx={{ position: 'relative', zIndex: 2 }}>
        <Typography gutterBottom variant="h5" component="div" sx={{ color: '#fff', fontWeight: 700 }}>
          Prefabrykacja szaf sterowniczych
        </Typography>
        <Typography variant="body2" sx={{ color: '#e0e0e0' }}>
          Kompleksowe wykonanie szaf sterowniczych dla przemysłu – od projektu po uruchomienie.
        </Typography>
        </CardContent>
        <CardActions
        sx={{
          justifyContent: 'flex-start',
          gap: 2,
          pb: 2,
          position: 'relative',
          zIndex: 2,
        }}
        >
      <Button
      variant="outlined"
      color="secondary"
      size="small"
      sx={{
        ml: { xs: 0, sm: 2 },
        mt: { xs: 2, sm: 0 },
      }}
      component="a"
      href="/oferta/szafy-sterownicze"
      >
    Sczegóły
      </Button>
        </CardActions>
      </Card>

  {/* karta 2 */}
<Card
  sx={{
    maxWidth: 280,
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    position: 'relative',
    overflow: 'hidden',
    boxShadow: '0 0 24px 12px hsla(210, 46.00%, 55.70%, 0.20)', // shadow dla całej karty
    border: '1px solid',
    borderColor: 'grey.700',
    '&::before': {
      content: '""',
      position: 'absolute',
      inset: 0,
      zIndex: 1,
      pointerEvents: 'none',
      background: 'linear-gradient(rgba(20, 30, 50, 0.75), rgba(9, 119, 245, 0.45))',
    },
  }}
>
 <CardMedia
  component="img"
  alt="Oprogramowanie PLC"
  image="/static/images/modernizacja-szaf-sterowniczych.png"
  sx={{
    position: 'relative',
    zIndex: 0,
    width: '100%',
    height: 260, // wysokość karty, możesz dostosować np. 180 lub 200
    objectFit: 'cover', // obrazek wypełnia całą szerokość i wysokość, nie jest rozciągnięty
    objectPosition: 'center',
  }}
/>
          <CardContent sx={{ position: 'relative', zIndex: 2 }}>
            <Typography gutterBottom variant="h5" component="div" sx={{ color: '#fff', fontWeight: 700 }}>
              Modernizacja szaf sterowniczych
            </Typography>
            <Typography variant="body2" sx={{ color: '#e0e0e0' }}>
              Unowocześnianie i rozbudowa istniejących systemów sterowania dla większej wydajności.
            </Typography>
          </CardContent>
          <CardActions
            sx={{
              justifyContent: 'flex-start',
              gap: 2,
              pb: 2,
              position: 'relative',
              zIndex: 2,
            }}
          >
      <Button
        variant="outlined"
        color="secondary"
        size="small"
        sx={{
          ml: { xs: 0, sm: 2 },
          mt: { xs: 2, sm: 0 },
        }}
              component="a"
      href="/oferta/modernizacja-szaf-sterowniczych"
      
      >
  Sczegóły
      </Button>
          </CardActions>
        </Card>



        
        {/* Karta 3 */}
<Card
  sx={{
    maxWidth: 280,
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    position: 'relative',
    overflow: 'hidden',
    boxShadow: '0 0 24px 12px hsla(210, 46.00%, 55.70%, 0.20)', // shadow dla całej karty
    border: '1px solid',
    borderColor: 'grey.700',
    '&::before': {
      content: '""',
      position: 'absolute',
      inset: 0,
      zIndex: 1,
      pointerEvents: 'none',
      background: 'linear-gradient(rgba(20, 30, 50, 0.75), rgba(9, 119, 245, 0.45))',
    },
  }}
>
          
  <CardMedia
  component="img"
  alt="Oprogramowanie PLC"
  image="/static/images/programowanie-plc-i-diagnostyka-szaf-sterowniczych.png"
  sx={{
    position: 'relative',
    zIndex: 0,
    width: '100%',
    height: 260, // wysokość karty, możesz dostosować np. 180 lub 200
    objectFit: 'cover', // obrazek wypełnia całą szerokość i wysokość, nie jest rozciągnięty
    objectPosition: 'center',
    }}
  />
        <CardContent sx={{ position: 'relative', zIndex: 2 }}>
        <Typography gutterBottom variant="h5" component="div" sx={{ color: '#fff', fontWeight: 700 }}>
          Oprogramowanie PLC
        </Typography>
        <Typography variant="body2" sx={{ color: '#e0e0e0' }}>
          Programowanie, wdrożenia i wsparcie techniczne dla sterowników PLC.
        </Typography>
        </CardContent>
        <CardActions
        sx={{
          justifyContent: 'flex-start',
          gap: 2,
          pb: 2,
          position: 'relative',
          zIndex: 2,
        }}
        >
      <Button
        variant="outlined"
        color="secondary"
        size="small"
        sx={{
          ml: { xs: 0, sm: 2 },
          mt: { xs: 2, sm: 0 },
        }}
              component="a"
      href="/oferta/programowanie-plc"
      
      >
  Sczegóły
      </Button>
        </CardActions>
      </Card>

{/* karta 4 */}
      <Card
  sx={{
    maxWidth: 280,
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    position: 'relative',
    overflow: 'hidden',
    boxShadow: '0 0 24px 12px hsla(210, 46.00%, 55.70%, 0.20)', // shadow dla całej karty
    border: '1px solid',
    borderColor: 'grey.700',
    '&::before': {
      content: '""',
      position: 'absolute',
      inset: 0,
      zIndex: 1,
      pointerEvents: 'none',
      background: 'linear-gradient(rgba(20, 30, 50, 0.75), rgba(9, 119, 245, 0.45))',
    },
  }}
>
  <CardMedia
  component="img"
  alt="Oprogramowanie PLC"
  image="/static/images/serwis-i-utrzymanie-ruchu.png"
  sx={{
    position: 'relative',
    zIndex: 0,
    width: '100%',
    height: 260, // wysokość karty, możesz dostosować np. 180 lub 200
    objectFit: 'cover', // obrazek wypełnia całą szerokość i wysokość, nie jest rozciągnięty
    objectPosition: 'center',
  }}
/>
        <CardContent sx={{ position: 'relative', zIndex: 2 }}>
        <Typography gutterBottom variant="h5" component="div" sx={{ color: '#fff', fontWeight: 700 }}>
         Serwis i utrzymanie ruchu
        </Typography>
        <Typography variant="body2" sx={{ color: '#e0e0e0' }}>
          Oferujemy kompleksowy serwis i naprawy szaf sterowniczych oraz urządzeń automatyki przemysłowej. 
        </Typography>
        </CardContent>
        <CardActions
        sx={{
          justifyContent: 'flex-start',
          gap: 2,
          pb: 2,
          position: 'relative',
          zIndex: 2,
        }}
        >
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
        </CardActions>
      </Card>

        
      </Box>
    </Container>
  );
}
