import * as React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import AutoFixHighRoundedIcon from '@mui/icons-material/AutoFixHighRounded';
import ConstructionRoundedIcon from '@mui/icons-material/ConstructionRounded';
import QueryStatsRoundedIcon from '@mui/icons-material/QueryStatsRounded';
import SettingsSuggestRoundedIcon from '@mui/icons-material/SettingsSuggestRounded';
import SupportAgentRoundedIcon from '@mui/icons-material/SupportAgentRounded';
import ThumbUpAltRoundedIcon from '@mui/icons-material/ThumbUpAltRounded';
import { Divider } from '@mui/material';
const items = [
  {
    icon: <SettingsSuggestRoundedIcon />,
    title: 'Indywidualne Rozwiązania',
    description:
      'Projektujemy i wykonujemy szafy sterownicze idealnie dopasowane do Twoich specyfikacji',
  },
  {
    icon: <ConstructionRoundedIcon />,
    title: 'Kompleksowa Modernizacja',
    description:
      'Unowocześniamy istniejące systemy, zwiększając ich funkcjonalność i żywotność.',
  },
  {
    icon: <ThumbUpAltRoundedIcon />,
    title: 'Gwarancja Jakości',
    description:
      'IStosujemy sprawdzone komponenty i rygorystyczne procedury kontroli',
  },
  // {
  //   icon: <AutoFixHighRoundedIcon />,
  //   title: 'Innovative functionality',
  //   description:
  //     'Stay ahead with features that set new standards, addressing your evolving needs better than the rest.',
  // },
  // {
  //   icon: <SupportAgentRoundedIcon />,
  //   title: 'Reliable support',
  //   description:
  //     'Count on our responsive customer support, offering assistance that goes beyond the purchase.',
  // },
  // {
  //   icon: <QueryStatsRoundedIcon />,
  //   title: 'Precision in every detail',
  //   description:
  //     'Enjoy a meticulously crafted product where small touches make a significant impact on your overall experience.',
  // },
];

export default function Highlights() {
  return (
    <Box
      id="highlights"
      sx={{
        pt: { xs: 4, sm: 16 },
        pb: { xs: 8, sm: 16 },
        height: {xs: 'auto', sm: '80vh' },
        display: 'flex',
        color: 'white',
                          backgroundImage: `
  linear-gradient(rgba(7, 8, 8, 0.6), rgb(12 53 115 / 56%)),
  url(/static/images/foto1.webp)
`,
      }}
    >
      <Container
        sx={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'left',
          gap: { xs: 3, sm: 6 },
        }}
      >
        <Box
          sx={{
            width: { sm: '100%', md: '100%' },
          
            textAlign: { sm: 'left', md: 'left' },
          }}
        >
          <Typography component="h2" variant="h4" gutterBottom>
            Doświadczenie i Profesjonalizm w Każdym Projekcie Szafy Sterowniczej
          </Typography>
          <Typography variant="body1" sx={{ color: 'grey.400' }}>
Nasz zespół specjalistów z wieloletnim doświadczeniem w branży automatyki i elektroniki gwarantuje najwyższą jakość wykonania i modernizacji szaf sterowniczych. Stawiamy na indywidualne podejście, precyzję i terminowość realizacji.
          </Typography>
        </Box>
        <Grid container spacing={2}>
          {items.map((item, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
              <Stack
                direction="column"
                component={Card}
                spacing={1}
                useFlexGap
                sx={{
                  color: 'inherit',
                  p: 3,
                  height: '100%',
                  // borderColor: 'hsla(240, 2.70%, 7.30%, 0.30)',
                  backgroundColor: '#07182a',
                }}
              >
                <Box sx={{ opacity: '50%' }}>{item.icon}</Box>
                <div>
                  <Typography gutterBottom sx={{ fontWeight: 'medium' }}>
                    {item.title}
                  </Typography>
                  <Divider sx={{ my: 1, borderColor: 'grey.600' }} />
                  <Typography variant="body2" sx={{ color: 'grey.400' }}>
                    {item.description}
                  </Typography>
                </div>
              </Stack>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
