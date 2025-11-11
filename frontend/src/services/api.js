import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const healthCheck = () => api.get('/health');

export const getModelInfo = () => api.get('/model/info');

export const getDataOverview = () => api.get('/data/overview');

export const getDataSample = (limit = 100, offset = 0) => 
  api.get(`/data/sample?limit=${limit}&offset=${offset}`);

export const getSalesDistribution = () => api.get('/charts/sales-distribution');

export const getCorrelationMatrix = () => api.get('/charts/correlation-matrix');

export const getSalesTrend = () => api.get('/charts/sales-trend');

export const getCategorySales = () => api.get('/charts/category-sales');

export const getRegionSales = () => api.get('/charts/region-sales');

export const predictSingleDay = (data) => api.post('/predict', data);

export const predictMultiDay = (days) => api.post('/predict/multi-day', { days });

export default api;
