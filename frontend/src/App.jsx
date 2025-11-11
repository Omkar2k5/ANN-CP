import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Layout from './components/Layout.jsx';
import Dashboard from './pages/Dashboard.jsx';
import DataExplorer from './pages/DataExplorer.jsx';
import Charts from './pages/Charts.jsx';
import Predictions from './pages/Predictions.jsx';
import ModelTraining from './pages/ModelTraining.jsx';
import Architecture from './pages/Architecture.jsx';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
    background: {
      default: '#f5f5f5',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/data" element={<DataExplorer />} />
            <Route path="/charts" element={<Charts />} />
            <Route path="/predictions" element={<Predictions />} />
            <Route path="/training" element={<ModelTraining />} />
            <Route path="/architecture" element={<Architecture />} />
          </Routes>
        </Layout>
      </Router>
    </ThemeProvider>
  );
}

export default App;
