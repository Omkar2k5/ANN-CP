import React, { useEffect, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  CircularProgress,
  Grid,
  Typography,
  Alert,
  Chip,
} from '@mui/material';
import {
  CheckCircle as CheckIcon,
  Error as ErrorIcon,
  Info as InfoIcon,
} from '@mui/icons-material';
import { getModelInfo, getDataOverview, healthCheck } from '../services/api';

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modelInfo, setModelInfo] = useState(null);
  const [dataOverview, setDataOverview] = useState(null);
  const [health, setHealth] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [healthRes, modelRes, dataRes] = await Promise.all([
        healthCheck(),
        getModelInfo(),
        getDataOverview(),
      ]);
      
      setHealth(healthRes.data);
      setModelInfo(modelRes.data);
      setDataOverview(dataRes.data);
      setError(null);
    } catch (err) {
      setError(err.message || 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" icon={<ErrorIcon />}>
        {error}
      </Alert>
    );
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>

      {health && (
        <Alert severity="success" icon={<CheckIcon />} sx={{ mb: 3 }}>
          System Status: {health.status} - Backend is running
        </Alert>
      )}

      <Grid container spacing={3}>
        {/* Model Information Card */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                <InfoIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
                Model Information
              </Typography>
              {modelInfo && (
                <Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    <strong>Model Type:</strong> {modelInfo.model_type}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    <strong>Input Shape:</strong> {JSON.stringify(modelInfo.input_shape)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    <strong>Total Parameters:</strong> {modelInfo.total_params?.toLocaleString()}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    <strong>Trainable Parameters:</strong> {modelInfo.trainable_params?.toLocaleString()}
                  </Typography>
                  
                  <Box mt={2}>
                    <Typography variant="subtitle2" gutterBottom>
                      Features:
                    </Typography>
                    <Box display="flex" flexWrap="wrap" gap={1}>
                      {modelInfo.features?.map((feature) => (
                        <Chip key={feature} label={feature} size="small" />
                      ))}
                    </Box>
                  </Box>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Model Performance Card */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Model Performance
              </Typography>
              {modelInfo?.metrics && (
                <Box>
                  <Typography variant="h4" color="primary" gutterBottom>
                    RMSE: {modelInfo.metrics.rmse?.toFixed(2)}
                  </Typography>
                  <Typography variant="body1" color="text.secondary" gutterBottom>
                    MAE: {modelInfo.metrics.mae?.toFixed(2)}
                  </Typography>
                  <Typography variant="body1" color="text.secondary" gutterBottom>
                    R² Score: {modelInfo.metrics.r2_score?.toFixed(4)}
                  </Typography>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Dataset Overview Card */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Dataset Overview
              </Typography>
              {dataOverview && (
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6} md={3}>
                    <Typography variant="body2" color="text.secondary">
                      Total Records
                    </Typography>
                    <Typography variant="h5">
                      {dataOverview.total_records?.toLocaleString()}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={6} md={3}>
                    <Typography variant="body2" color="text.secondary">
                      Date Range
                    </Typography>
                    <Typography variant="body1">
                      {dataOverview.date_range?.start} to {dataOverview.date_range?.end}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={6} md={3}>
                    <Typography variant="body2" color="text.secondary">
                      Products
                    </Typography>
                    <Typography variant="h5">
                      {dataOverview.unique_products}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={6} md={3}>
                    <Typography variant="body2" color="text.secondary">
                      Total Sales
                    </Typography>
                    <Typography variant="h5">
                      ${dataOverview.total_sales?.toLocaleString()}
                    </Typography>
                  </Grid>
                </Grid>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
