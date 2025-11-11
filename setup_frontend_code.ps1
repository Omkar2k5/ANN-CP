# Complete Frontend Code Setup Script
# This script creates all React source files

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Frontend Code Recreation Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Create src/index.js
Write-Host "Creating src/index.js..." -ForegroundColor Yellow
@"
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
"@ | Out-File -FilePath "frontend/src/index.js" -Encoding utf8

# Create src/index.css
Write-Host "Creating src/index.css..." -ForegroundColor Yellow
@"
body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

code {
  font-family: source-code-pro, Menlo, Monaco, Consolas, 'Courier New',
    monospace;
}

* {
  box-sizing: border-box;
}
"@ | Out-File -FilePath "frontend/src/index.css" -Encoding utf8

# Create src/App.js
Write-Host "Creating src/App.js..." -ForegroundColor Yellow
@"
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import DataExplorer from './pages/DataExplorer';
import Charts from './pages/Charts';
import Predictions from './pages/Predictions';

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
          </Routes>
        </Layout>
      </Router>
    </ThemeProvider>
  );
}

export default App;
"@ | Out-File -FilePath "frontend/src/App.js" -Encoding utf8

Write-Host "✅ Core files created!" -ForegroundColor Green
Write-Host ""
Write-Host "To complete the setup:" -ForegroundColor Yellow
Write-Host "1. cd frontend" -ForegroundColor White
Write-Host "2. npm install" -ForegroundColor White
Write-Host "3. Contact me to create the remaining component files (Layout, Dashboard, DataExplorer, Charts, Predictions, api.js)" -ForegroundColor White
Write-Host ""
Write-Host "The backend (backend/app.py) is already created and ready!" -ForegroundColor Green
