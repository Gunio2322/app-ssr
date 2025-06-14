import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import InputLabel from '@mui/material/InputLabel';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import visuallyHidden from '@mui/utils/visuallyHidden';
import { styled } from '@mui/material/styles';

const StyledBox = styled('div')(({ theme }) => ({
    alignSelf: 'center',
    width: '100%',
    height: 400,
    marginTop: theme.spacing(8),
    borderRadius: (theme.vars || theme).shape.borderRadius,
    outline: '6px solid',
    outlineColor: theme.palette.mode === 'dark' ? 'hsla(220, 20%, 42%, 0.1)' : 'hsla(220, 25%, 80%, 0.2)',
    border: '1px solid',
    borderColor: theme.palette.mode === 'dark'
        ? (theme.vars || theme).palette.grey[700]
        : (theme.vars || theme).palette.grey[200],
    boxShadow: theme.palette.mode === 'dark'
        ? '0 0 24px 12px hsla(210, 100%, 25%, 0.2)'
        : '0 0 12px 8px hsla(220, 25%, 80%, 0.2)',
    backgroundImage: theme.palette.mode === 'dark'
        ? `url(${process.env.TEMPLATE_IMAGE_URL || 'https://mui.com'}/static/screenshots/material-ui/getting-started/templates/dashboard-dark.jpg)`
        : `url(${process.env.TEMPLATE_IMAGE_URL || 'https://mui.com'}/static/screenshots/material-ui/getting-started/templates/dashboard.jpg)`,
    backgroundSize: 'cover',
    [theme.breakpoints.up('sm')]: {
        marginTop: theme.spacing(10),
        height: 700,
    },
}));

export default function AboutDetails() {
    return (
        <Box
            // id="hero"
            sx={(theme) => ({
                width: '100%',
                backgroundRepeat: 'no-repeat',
                backgroundImage:
                    theme.palette.mode === 'dark'
                        ? 'radial-gradient(ellipse 80% 50% at 50% -20%, hsl(210, 100%, 16%), transparent)'
                        : 'radial-gradient(ellipse 80% 50% at 50% -20%, hsl(210, 100%, 90%), transparent)',
            })}
        >
            <Container
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    pt: { xs: 14, sm: 20 },
                    pb: { xs: 8, sm: 12 },
                }}
            >
                <Stack
                    spacing={2}
                    useFlexGap
                    sx={{ alignItems: 'left', width: { xs: '100%', sm: '70%' } }}
                >
                    <Typography
                        variant="h1"
                        sx={{
                            display: 'flex',
                            flexDirection: { xs: 'column', sm: 'row' },
                            alignItems: 'left',
                            fontSize: 'clamp(3rem, 10vw, 3.5rem)',
                        }}
                    >

                        Kim Jesteśmy?

                    </Typography>
                    <Typography
                        variant="h2"
                        sx={{
                            display: 'flex',
                            flexDirection: { xs: 'column', sm: 'row' },
                            alignItems: 'left',
                            fontSize: 'clamp(1.5rem, 5vw, 2rem)',
                        }}
                    >
                        Pasja, Doświadczenie i Precyzja w Automatyce Przemysłowej
                    </Typography>



                    <Typography
                        sx={{
                            textAlign: 'left',
                            color: 'text.secondary',
                            width: { sm: '100%', md: '80%' },
                        }}
                    >
                        Od lat wspieramy polski przemysł, dostarczając innowacyjne i niezawodne rozwiązania w zakresie automatyki i sterowania. Nasza firma to połączenie doświadczenia, wiedzy technicznej i prawdziwej pasji do tworzenia systemów, które realnie zwiększają wydajność i bezpieczeństwo produkcji.
                    </Typography>
                    <Typography
                        sx={{
                            textAlign: 'left',
                            color: 'text.secondary',
                            width: { sm: '100%', md: '80%' },
                        }}
                    >
                        Naszą misją jest bycie zaufanym partnerem dla firm poszukujących profesjonalnych szaf sterowniczych oraz kompleksowych usług automatyki przemysłowej. Kierujemy się wartościami takimi jak:
                    </Typography>

                    <Typography
                        sx={{
                            textAlign: 'left',
                            color: 'text.secondary',
                            width: { sm: '100%', md: '80%' },
                        }}
                    >
                        * Innowacyjność: Ciągle poszukujemy nowych technologii i rozwiązań, aby dostarczać szafy sterownicze na miarę przyszłości.
                        * Jakość: Stawiamy na najwyższą jakość komponentów i wykonania, co gwarantuje niezawodność i długie działanie szaf.
                        * Partnerstwo: Budujemy długoterminowe relacje z klientami, oparte na wzajemnym zaufaniu i zrozumieniu potrzeb.
                        * Odpowiedzialność: Działamy z pełną odpowiedzialnością za każdy projekt, od koncepcji po wdrożenie i serwis.

                    </Typography>

                    <Typography
                        sx={{
                            textAlign: 'left',
                            color: 'text.secondary',
                            width: { sm: '100%', md: '80%' },
                        }}
                    >
                        Nasz Zespół:
                        Eksperci w Dziedzinie Automatyki i Sterowania
                        Jesteśmy dumni z naszego zespołu – to wykwalifikowani inżynierowie, technicy i projektanci, posiadający bogate doświadczenie w dziedzinie projektowania szaf sterowniczych, prefabrykacji szaf sterowniczych oraz modernizacji systemów sterowania. Regularnie uczestniczymy w szkoleniach i konferencjach branżowych, aby nasza wiedza i umiejętności zawsze odpowiadały najnowszym standardom. Każdy z nas wnosi unikalne kompetencje, tworząc synergię, która pozwala realizować nawet najbardziej złożone projekty.
                    </Typography>

                    <Typography
                        sx={{
                            textAlign: 'left',
                            color: 'text.secondary',
                            width: { sm: '100%', md: '80%' },
                        }}
                    >
                        Nasza Historia
                        Od skromnych początków w [rok] do dynamicznie rozwijającej się firmy. Opowiedz o kluczowych momentach, kamieniach milowych i rozwoju firmy.

                    </Typography>








                    <Stack
                        direction={{ xs: 'column', sm: 'row' }}
                        spacing={1}
                        useFlexGap
                        sx={{ pt: 2, width: { xs: '100%', sm: '350px' } }}
                    >
                        <InputLabel htmlFor="email-hero" sx={visuallyHidden}>
                            Email
                        </InputLabel>
                        <TextField
                            id="email-hero"
                            hiddenLabel
                            size="small"
                            variant="outlined"
                            aria-label="Enter your email address"
                            placeholder="Your email address"
                            fullWidth
                            slotProps={{
                                htmlInput: {
                                    autoComplete: 'off',
                                    'aria-label': 'Enter your email address',
                                },
                            }}
                        />
                        <Button
                            variant="contained"
                            color="primary"
                            size="small"
                            sx={{ minWidth: 'fit-content' }}
                        >
                            Start now
                        </Button>
                    </Stack>
                    <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ textAlign: 'center' }}
                    >
                        By clicking &quot;Start now&quot; you agree to our&nbsp;
                        <Link href="#" color="primary">
                            Terms & Conditions
                        </Link>
                        .
                    </Typography>
                </Stack>
                {/* <StyledBox id="image" /> */}
            </Container>
        </Box>
    );
}