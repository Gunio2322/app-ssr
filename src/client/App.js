import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import { HelmetProvider } from 'react-helmet-async';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import AppAppBar from './components/AppAppBar'; // Import your AppBar component
import { Divider } from '@mui/material';
import Footer from './components/Footer'; // Import your Footer component       
import Hero from './components/Hero'; // Import your Hero component
import { Container } from '@mui/material'; // Import Container for layout
import { Box } from '@mui/material'; // Import Box for layout
import { Button } from '@mui/material'; // Import Button for layout
import { Typography } from '@mui/material'; // Import Typography for layout
import { Grid } from '@mui/material'; // Import Grid for layout
import { Paper } from '@mui/material'; // Import Paper for layout

const theme = createTheme({
    palette: {
        mode: 'dark', // Możesz zmienić na 'dark' dla ciemnego motywu
        primary: {
            main: '#1976d2',
        },
        secondary: {
            main: '#dc004e',
        },
    },
});

const App = () => {
    return (
        <HelmetProvider>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                <AppAppBar />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                </Routes>
                <Footer />
            </ThemeProvider>
        </HelmetProvider>
    );
};

export default App;