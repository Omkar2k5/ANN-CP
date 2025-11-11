import React, { useEffect, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  CircularProgress,
  Grid,
  Typography,
  Alert,
  Tab,
  Tabs,
} from '@mui/material';
import {
  getSalesDistribution,
  getCorrelationMatrix,
  getSalesTrend,
  getCategorySales,
  getRegionSales,
} from '../services/api';

function TabPanel({ children, value, index }) {
  return (
    <div hidden={value !== index}>
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

export default function Charts() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [charts, setCharts] = useState({});
  const [tabValue, setTabValue] = useState(0);

  useEffect(() => {
    fetchCharts();
  }, []);

  const fetchCharts = async () => {
    try {
      setLoading(true);
      const [
        salesDistRes,
        correlationRes,
        trendRes,
        categoryRes,
        regionRes,
      ] = await Promise.all([
        getSalesDistribution(),
        getCorrelationMatrix(),
        getSalesTrend(),
        getCategorySales(),
        getRegionSales(),
      ]);

      setCharts({
        salesDistribution: salesDistRes.data.image,
        correlation: correlationRes.data.image,
        trend: trendRes.data.image,
        category: categoryRes.data.image,
        region: regionRes.data.image,
      });
      setError(null);
    } catch (err) {
      setError(err.message || 'Failed to fetch charts');
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Data Visualizations
      </Typography>

      <Card>
        <CardContent>
          <Tabs value={tabValue} onChange={handleTabChange} variant="scrollable">
            <Tab label="Sales Distribution" />
            <Tab label="Correlation Matrix" />
            <Tab label="Sales Trend" />
            <Tab label="Category Sales" />
            <Tab label="Region Sales" />
          </Tabs>

          <TabPanel value={tabValue} index={0}>
            <Typography variant="h6" gutterBottom>
              Sales Distribution
            </Typography>
            {charts.salesDistribution && (
              <img
                src={`data:image/png;base64,${charts.salesDistribution}`}
                alt="Sales Distribution"
                style={{ maxWidth: '100%', height: 'auto' }}
              />
            )}
          </TabPanel>

          <TabPanel value={tabValue} index={1}>
            <Typography variant="h6" gutterBottom>
              Feature Correlation Matrix
            </Typography>
            {charts.correlation && (
              <img
                src={`data:image/png;base64,${charts.correlation}`}
                alt="Correlation Matrix"
                style={{ maxWidth: '100%', height: 'auto' }}
              />
            )}
          </TabPanel>

          <TabPanel value={tabValue} index={2}>
            <Typography variant="h6" gutterBottom>
              Sales Trend Over Time
            </Typography>
            {charts.trend && (
              <img
                src={`data:image/png;base64,${charts.trend}`}
                alt="Sales Trend"
                style={{ maxWidth: '100%', height: 'auto' }}
              />
            )}
          </TabPanel>

          <TabPanel value={tabValue} index={3}>
            <Typography variant="h6" gutterBottom>
              Sales by Category
            </Typography>
            {charts.category && (
              <img
                src={`data:image/png;base64,${charts.category}`}
                alt="Category Sales"
                style={{ maxWidth: '100%', height: 'auto' }}
              />
            )}
          </TabPanel>

          <TabPanel value={tabValue} index={4}>
            <Typography variant="h6" gutterBottom>
              Sales by Region
            </Typography>
            {charts.region && (
              <img
                src={`data:image/png;base64,${charts.region}`}
                alt="Region Sales"
                style={{ maxWidth: '100%', height: 'auto' }}
              />
            )}
          </TabPanel>
        </CardContent>
      </Card>
    </Box>
  );
}
