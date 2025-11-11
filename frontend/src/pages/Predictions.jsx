import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Button,
  TextField,
  Typography,
  Alert,
  CircularProgress,
  Grid,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Tooltip,
  IconButton,
  Chip,
  Stack,
} from '@mui/material';
import {
  Info as InfoIcon,
  TrendingUp as TrendingUpIcon,
  CalendarToday as CalendarIcon,
} from '@mui/icons-material';
import { predictSingleDay, predictMultiDay } from '../services/api';

const DAYS_OF_WEEK = [
  { value: 0, label: 'Monday' },
  { value: 1, label: 'Tuesday' },
  { value: 2, label: 'Wednesday' },
  { value: 3, label: 'Thursday' },
  { value: 4, label: 'Friday' },
  { value: 5, label: 'Saturday' },
  { value: 6, label: 'Sunday' },
];

const MONTHS = [
  { value: 1, label: 'January' },
  { value: 2, label: 'February' },
  { value: 3, label: 'March' },
  { value: 4, label: 'April' },
  { value: 5, label: 'May' },
  { value: 6, label: 'June' },
  { value: 7, label: 'July' },
  { value: 8, label: 'August' },
  { value: 9, label: 'September' },
  { value: 10, label: 'October' },
  { value: 11, label: 'November' },
  { value: 12, label: 'December' },
];

export default function Predictions() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [singleDayResult, setSingleDayResult] = useState(null);
  const [multiDayResult, setMultiDayResult] = useState(null);
  const [smartResult, setSmartResult] = useState(null);
  const [days, setDays] = useState(7);
  const [selectedDate, setSelectedDate] = useState('');
  const [activeChart, setActiveChart] = useState('line_chart');

  // Simplified form state
  const [formData, setFormData] = useState({
    Sales: 5000,
    DayOfWeek: 1,
    Month: 11,
    Lag_1: 4800,
    Lag_7: 5200,
    Rolling_Mean_7: 5100,
  });

  const handleFormChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: parseFloat(value) || 0,
    }));
  };

  const handleSingleDayPredict = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await predictSingleDay(formData);
      setSingleDayResult(response.data);
    } catch (err) {
      setError(err.message || 'Failed to make prediction');
    } finally {
      setLoading(false);
    }
  };

  const handleMultiDayPredict = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await predictMultiDay(days);
      setMultiDayResult(response.data);
    } catch (err) {
      setError(err.message || 'Failed to make multi-day prediction');
    } finally {
      setLoading(false);
    }
  };

  const handleSmartPredict = async () => {
    if (!selectedDate) {
      setError('Please select a date');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      // Calculate days from today
      const today = new Date();
      const targetDate = new Date(selectedDate);
      const daysDiff = Math.ceil((targetDate - today) / (1000 * 60 * 60 * 24));
      
      if (daysDiff < 1) {
        setError('Please select a future date');
        setLoading(false);
        return;
      }
      
      if (daysDiff > 30) {
        setError('Maximum 30 days forecast supported');
        setLoading(false);
        return;
      }

      const response = await predictMultiDay(daysDiff);
      setSmartResult({
        ...response.data,
        targetDate: selectedDate,
        daysAhead: daysDiff,
      });
    } catch (err) {
      setError(err.message || 'Failed to make smart prediction');
    } finally {
      setLoading(false);
    }
  };

  const quickForecastOptions = [7, 14, 30];

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Sales Forecasting
      </Typography>
      <Typography variant="body2" color="text.secondary" gutterBottom sx={{ mb: 3 }}>
        Predict future sales using LSTM neural network trained on historical data
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      <Grid container spacing={3}>
        {/* OPTION 1: Smart Date-Based Prediction */}
        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
            <CardContent sx={{ color: 'white' }}>
              <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                <CalendarIcon />
                <Typography variant="h6">
                  📅 Smart Date Prediction
                </Typography>
              </Stack>
              <Typography variant="body2" sx={{ mb: 3, opacity: 0.9 }}>
                Simply pick a future date to get sales forecast
              </Typography>

              <TextField
                fullWidth
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
                sx={{ 
                  mb: 2,
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: 'rgba(255,255,255,0.9)',
                  }
                }}
                inputProps={{
                  min: new Date().toISOString().split('T')[0],
                }}
              />

              <Button
                variant="contained"
                fullWidth
                onClick={handleSmartPredict}
                disabled={loading}
                sx={{ 
                  mt: 1,
                  backgroundColor: 'white',
                  color: '#667eea',
                  '&:hover': {
                    backgroundColor: 'rgba(255,255,255,0.9)',
                  }
                }}
                startIcon={loading ? <CircularProgress size={20} /> : <TrendingUpIcon />}
              >
                {loading ? 'Predicting...' : 'Get Prediction'}
              </Button>

              {smartResult && (
                <Box sx={{ mt: 3, p: 2, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 2 }}>
                  <Typography variant="subtitle2" gutterBottom>
                    Forecast for {smartResult.targetDate}
                  </Typography>
                  <Typography variant="h4" sx={{ mb: 1 }}>
                    ${smartResult.predictions?.[smartResult.daysAhead - 1]?.predicted_sales?.toFixed(2) || 'N/A'}
                  </Typography>
                  <Chip 
                    label={`${smartResult.daysAhead} days ahead`} 
                    size="small" 
                    sx={{ backgroundColor: 'rgba(255,255,255,0.3)' }}
                  />
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* OPTION 2: Quick Multi-Day Forecast */}
        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                <TrendingUpIcon color="primary" />
                <Typography variant="h6">
                  📈 Multi-Day Forecast
                </Typography>
              </Stack>
              <Typography variant="body2" color="text.secondary" gutterBottom sx={{ mb: 3 }}>
                Generate sales forecast for next 1-30 days with visual charts
              </Typography>

              <Typography variant="subtitle2" gutterBottom>
                Quick Select:
              </Typography>
              <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                {quickForecastOptions.map((option) => (
                  <Chip
                    key={option}
                    label={`${option} days`}
                    onClick={() => setDays(option)}
                    color={days === option ? 'primary' : 'default'}
                    clickable
                  />
                ))}
              </Stack>

              <TextField
                fullWidth
                label="Number of Days"
                type="number"
                value={days}
                onChange={(e) => setDays(parseInt(e.target.value) || 1)}
                inputProps={{ min: 1, max: 30 }}
                sx={{ mb: 2 }}
              />

              <Button
                variant="contained"
                fullWidth
                onClick={handleMultiDayPredict}
                disabled={loading}
                startIcon={loading ? <CircularProgress size={20} /> : <TrendingUpIcon />}
              >
                {loading ? 'Generating...' : 'Generate Forecast'}
              </Button>

              {multiDayResult && (
                <Box sx={{ mt: 3 }}>
                  <Divider sx={{ mb: 2 }} />
                  <Grid container spacing={2}>
                    <Grid item xs={6} sm={3}>
                      <Typography variant="caption" color="text.secondary">
                        Average Daily
                      </Typography>
                      <Typography variant="h6">
                        ${multiDayResult.statistics?.average?.toFixed(0)}
                      </Typography>
                    </Grid>
                    <Grid item xs={6} sm={3}>
                      <Typography variant="caption" color="text.secondary">
                        Total Forecast
                      </Typography>
                      <Typography variant="h6" color="primary">
                        ${multiDayResult.statistics?.total?.toFixed(0)}
                      </Typography>
                    </Grid>
                    <Grid item xs={6} sm={3}>
                      <Typography variant="caption" color="text.secondary">
                        Min / Max
                      </Typography>
                      <Typography variant="body2">
                        ${multiDayResult.statistics?.min?.toFixed(0)} / ${multiDayResult.statistics?.max?.toFixed(0)}
                      </Typography>
                    </Grid>
                    <Grid item xs={6} sm={3}>
                      <Typography variant="caption" color="text.secondary">
                        Std Dev
                      </Typography>
                      <Typography variant="body2">
                        ±${multiDayResult.statistics?.std_dev?.toFixed(0)}
                      </Typography>
                    </Grid>
                  </Grid>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>


        {/* Detailed Forecast Table */}
        {(multiDayResult?.predictions || smartResult?.predictions) && (
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  📋 Detailed Daily Forecast
                </Typography>
                <TableContainer component={Paper} sx={{ mt: 2, maxHeight: 400 }}>
                  <Table stickyHeader size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell><strong>Day</strong></TableCell>
                        <TableCell><strong>Date</strong></TableCell>
                        <TableCell><strong>Day Name</strong></TableCell>
                        <TableCell align="right"><strong>Predicted Sales</strong></TableCell>
                        <TableCell align="right"><strong>Change</strong></TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {(multiDayResult?.predictions || smartResult?.predictions)?.map((pred, index) => {
                        const prevSales = index > 0 ? (multiDayResult?.predictions || smartResult?.predictions)[index - 1].predicted_sales : null;
                        const change = prevSales ? ((pred.predicted_sales - prevSales) / prevSales * 100) : null;
                        
                        // Calculate future date and day name
                        const today = new Date();
                        const futureDate = new Date(today);
                        futureDate.setDate(today.getDate() + pred.day);
                        const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
                        const dayName = dayNames[futureDate.getDay()];
                        const dateStr = futureDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
                        
                        return (
                          <TableRow key={index} hover>
                            <TableCell>Day {pred.day}</TableCell>
                            <TableCell>{dateStr}</TableCell>
                            <TableCell>
                              <Chip label={dayName} size="small" variant="outlined" />
                            </TableCell>
                            <TableCell align="right">
                              <strong>${pred.predicted_sales.toFixed(2)}</strong>
                            </TableCell>
                            <TableCell align="right">
                              {change !== null && (
                                <Chip
                                  label={`${change > 0 ? '+' : ''}${change.toFixed(1)}%`}
                                  size="small"
                                  color={change > 0 ? 'success' : change < 0 ? 'error' : 'default'}
                                />
                              )}
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </TableContainer>
              </CardContent>
            </Card>
          </Grid>
        )}

        {/* OPTION 3: Advanced Prediction with Tooltips */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                <InfoIcon color="primary" />
                <Typography variant="h6">
                  🔧 Advanced Prediction (Manual Features)
                </Typography>
                <Tooltip title="For advanced users who want to manually input model features">
                  <IconButton size="small">
                    <InfoIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              </Stack>
              <Typography variant="body2" color="text.secondary" gutterBottom sx={{ mb: 3 }}>
                Manually configure all model input features for custom predictions
              </Typography>

              <Grid container spacing={2}>
                <Grid item xs={12} sm={6} md={4}>
                  <FormControl fullWidth>
                    <InputLabel>Day of Week</InputLabel>
                    <Select
                      value={formData.DayOfWeek}
                      label="Day of Week"
                      onChange={(e) => handleFormChange('DayOfWeek', e.target.value)}
                    >
                      {DAYS_OF_WEEK.map((day) => (
                        <MenuItem key={day.value} value={day.value}>
                          {day.label}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={12} sm={6} md={4}>
                  <FormControl fullWidth>
                    <InputLabel>Month</InputLabel>
                    <Select
                      value={formData.Month}
                      label="Month"
                      onChange={(e) => handleFormChange('Month', e.target.value)}
                    >
                      {MONTHS.map((month) => (
                        <MenuItem key={month.value} value={month.value}>
                          {month.label}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={12} sm={6} md={4}>
                  <Tooltip title="Current/most recent sales value">
                    <TextField
                      fullWidth
                      label="Current Sales"
                      type="number"
                      value={formData.Sales}
                      onChange={(e) => handleFormChange('Sales', e.target.value)}
                    />
                  </Tooltip>
                </Grid>

                <Grid item xs={12} sm={6} md={4}>
                  <Tooltip title="Sales from yesterday (1 day ago)">
                    <TextField
                      fullWidth
                      label="Lag 1 (Yesterday's Sales)"
                      type="number"
                      value={formData.Lag_1}
                      onChange={(e) => handleFormChange('Lag_1', e.target.value)}
                    />
                  </Tooltip>
                </Grid>

                <Grid item xs={12} sm={6} md={4}>
                  <Tooltip title="Sales from 7 days ago (same day last week)">
                    <TextField
                      fullWidth
                      label="Lag 7 (Last Week's Sales)"
                      type="number"
                      value={formData.Lag_7}
                      onChange={(e) => handleFormChange('Lag_7', e.target.value)}
                    />
                  </Tooltip>
                </Grid>

                <Grid item xs={12} sm={6} md={4}>
                  <Tooltip title="Average sales over the last 7 days">
                    <TextField
                      fullWidth
                      label="Rolling Mean (7-day avg)"
                      type="number"
                      value={formData.Rolling_Mean_7}
                      onChange={(e) => handleFormChange('Rolling_Mean_7', e.target.value)}
                    />
                  </Tooltip>
                </Grid>
              </Grid>

              <Button
                variant="outlined"
                fullWidth
                onClick={handleSingleDayPredict}
                disabled={loading}
                sx={{ mt: 3 }}
                startIcon={loading ? <CircularProgress size={20} /> : <TrendingUpIcon />}
              >
                {loading ? 'Calculating...' : 'Calculate Prediction'}
              </Button>

              {singleDayResult && (
                <Box sx={{ mt: 3, p: 2, backgroundColor: 'success.light', borderRadius: 2 }}>
                  <Typography variant="h5" color="success.dark">
                    Predicted Sales: ${singleDayResult.predicted_sales?.toFixed(2)}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Generated: {new Date(singleDayResult.timestamp).toLocaleString()}
                  </Typography>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
