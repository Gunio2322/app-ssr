import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import Box from '@mui/material/Box';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';

const cardData = [
  {
    title: 'Wykonawstwo szaf sterowniczych',
    image: '/static/images/szafa-sterownicza-wykonanie.webp',
    short: 'Lizards are a widespread group of squamate reptiles, with over 6,000 species, ranging across all continents except Antarctica',
    long: 'Szczegółowy opis wykonawstwa szaf sterowniczych. Tutaj możesz dodać więcej informacji, zdjęć lub linków.',
  },
  {
    title: 'Modernizacja szaf sterowniczych',
    image: '/static/images/szafa-sterownicza.webp',
    short: 'Rozbudowa i Przebudowa: Modernizacja istniejących systemów sterowania w celu zwiększenia wydajności i funkcjonalności.',
    long: 'Szczegółowy opis modernizacji szaf sterowniczych. Możesz tu umieścić dodatkowe zalety i przykłady realizacji.',
  },
  {
    title: 'Oprogramowanie PLC',
    image: '/static/images/cards/contemplative-reptile.jpg',
    short: 'Lizards are a widespread group of squamate reptiles, with over 6,000 species, ranging across all continents except Antarctica',
    long: 'Opis usług związanych z programowaniem PLC, wdrożeniami i wsparciem technicznym.',
  },
];

export default function ActionAreaCard() {
  const [open, setOpen] = React.useState(false);
  const [selected, setSelected] = React.useState(null);

  const handleOpen = (index) => {
    setSelected(index);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelected(null);
  };

  return (
    <>
      <Card sx={{ maxWidth: 1200, mx: 'auto', p: 2 }}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            gap: 2,
            justifyContent: 'center',
            alignItems: 'stretch',
          }}
        >
          {cardData.map((card, idx) => (
            <CardActionArea
              key={card.title}
              sx={{
                flex: 1,
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': {
                  transform: 'scale(1.03)',
                  boxShadow: 6,
                },
              }}
              onClick={() => handleOpen(idx)}
            >
              <CardMedia
                component="img"
                height="140"
                image={card.image}
                alt={card.title}
              />
              <CardContent>
                <Typography gutterBottom variant="h5" component="div">
                  {card.title}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {card.short}
                </Typography>
              </CardContent>
            </CardActionArea>
          ))}
        </Box>
      </Card>
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>
          {selected !== null ? cardData[selected].title : ''}
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            {selected !== null ? cardData[selected].long : ''}
          </DialogContentText>
        </DialogContent>
      </Dialog>
    </>
  );
}
