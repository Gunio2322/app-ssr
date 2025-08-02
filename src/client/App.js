import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import { HelmetProvider } from 'react-helmet-async';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Footer from './components/Footer';       
import AppAppBar from './components/AppAppBar';
import Prefabrication from './pages/Prefabrykacja';
import Modernization from './pages/Modernizacja';   
import Plc from './pages/Programming'; // Importing the PLC programming page
import DurDiagnostic from './pages/Dur';
import Offerts from './pages/OffertsPage'; // Importing the Offerts page
const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
    background: {
      default: '#07182a', // Ustawienie globalnego koloru tła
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
                    <Route path="/o-firmie" element={<About />} />
                    <Route path="/kontakt" element={<Contact />} />
                    <Route path="/oferta/szafy-sterownicze" element={<Prefabrication />} /> 
                    <Route path="/oferta/modernizacja-szaf-sterowniczych" element={<Modernization />} />
                    <Route path="/oferta/programowanie-plc" element={<Plc />} />
                    <Route path="/oferta/servis-i-utrzymanie-ruchu" element={<DurDiagnostic />} /> 
                    <Route path="/oferta" element={<Offerts />} />
                    
                </Routes>
                <Footer />
            </ThemeProvider>
        </HelmetProvider>
    );
};

export default App;