import React, { useEffect, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  CircularProgress,
  Typography,
  Alert,
  Grid,
  Chip,
  List,
  ListItem,
  ListItemText,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Stack,
} from '@mui/material';
import {
  ExpandMore as ExpandMoreIcon,
  CheckCircle as CheckIcon,
  Timeline as TimelineIcon,
  Architecture as ArchitectureIcon,
  Assessment as AssessmentIcon,
  Storage as StorageIcon,
  Code as CodeIcon,
} from '@mui/icons-material';
import axios from 'axios';

export default function ModelTraining() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [trainingInfo, setTrainingInfo] = useState(null);

  useEffect(() => {
    fetchTrainingInfo();
  }, []);

  const fetchTrainingInfo = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/training/info');
      setTrainingInfo(response.data);
      setError(null);
    } catch (err) {
      setError(err.message || 'Failed to fetch training information');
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
    return <Alert severity="error">{error}</Alert>;
  }

  if (!trainingInfo) {
    return <Alert severity="warning">No training information available</Alert>;
  }

  return (
    <Box>
      {/* Header */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" gutterBottom>
          🧠 Model Training
        </Typography>
        <Typography variant="h5" color="primary" gutterBottom>
          {trainingInfo.title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Author: {trainingInfo.author} | Notebook: {trainingInfo.notebook_file}
        </Typography>
        <Chip 
          label={trainingInfo.status} 
          color="success" 
          icon={<CheckIcon />} 
          sx={{ mt: 1 }}
        />
      </Box>

      {/* Dataset Information */}
      <Accordion defaultExpanded>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <StorageIcon sx={{ mr: 2 }} />
          <Typography variant="h6">1. Dataset Information</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle2" color="text.secondary">
                    Dataset Name
                  </Typography>
                  <Typography variant="h6">{trainingInfo.dataset.name}</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle2" color="text.secondary">
                    Shape
                  </Typography>
                  <Typography variant="h6">
                    {trainingInfo.dataset.shape[0].toLocaleString()} rows × {trainingInfo.dataset.shape[1]} columns
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle2" color="text.secondary">
                    Total Records
                  </Typography>
                  <Typography variant="h6">
                    {trainingInfo.dataset.total_records.toLocaleString()}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle2" color="text.secondary">
                    Date Range
                  </Typography>
                  <Typography variant="h6">
                    {trainingInfo.dataset.date_range.start} to {trainingInfo.dataset.date_range.end}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          <Box sx={{ mt: 3 }}>
            <Typography variant="subtitle2" gutterBottom>
              Columns ({trainingInfo.dataset.columns.length}):
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {trainingInfo.dataset.columns.map((col) => (
                <Chip key={col} label={col} size="small" variant="outlined" />
              ))}
            </Stack>
          </Box>
        </AccordionDetails>
      </Accordion>

      {/* Preprocessing Steps */}
      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <TimelineIcon sx={{ mr: 2 }} />
          <Typography variant="h6">2. Data Preprocessing</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            <strong>Scaling Method:</strong> {trainingInfo.preprocessing.scaling_method}
          </Typography>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            <strong>Sequence Length:</strong> {trainingInfo.preprocessing.sequence_length} timesteps
          </Typography>
          <Typography variant="body2" color="text.secondary" gutterBottom sx={{ mb: 2 }}>
            <strong>Total Features:</strong> {trainingInfo.preprocessing.total_features}
          </Typography>

          <Typography variant="subtitle2" gutterBottom>
            Preprocessing Steps:
          </Typography>
          <List dense>
            {trainingInfo.preprocessing.steps.map((step) => (
              <ListItem key={step.step}>
                <Chip label={step.step} size="small" color="primary" sx={{ mr: 2 }} />
                <ListItemText primary={step.description} />
              </ListItem>
            ))}
          </List>

          <Box sx={{ mt: 2 }}>
            <Typography variant="subtitle2" gutterBottom>
              Features Engineered:
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {trainingInfo.preprocessing.features_engineered.map((feature) => (
                <Chip key={feature} label={feature} color="secondary" size="small" />
              ))}
            </Stack>
          </Box>
        </AccordionDetails>
      </Accordion>

      {/* Model Architecture */}
      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <ArchitectureIcon sx={{ mr: 2 }} />
          <Typography variant="h6">3. Model Architecture</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" color="text.secondary">
                <strong>Model Type:</strong> {trainingInfo.model_architecture.type}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Input Shape:</strong> [{trainingInfo.model_architecture.input_shape.join(', ')}]
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Optimizer:</strong> {trainingInfo.model_architecture.optimizer.name} 
                (LR: {trainingInfo.model_architecture.optimizer.learning_rate})
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" color="text.secondary">
                <strong>Loss Function:</strong> {trainingInfo.model_architecture.loss_function}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Total Parameters:</strong> {trainingInfo.model_architecture.total_parameters.toLocaleString()}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Trainable:</strong> {trainingInfo.model_architecture.trainable_parameters.toLocaleString()}
              </Typography>
            </Grid>
          </Grid>

          <Typography variant="subtitle2" gutterBottom>
            Layer Architecture:
          </Typography>
          <TableContainer component={Paper} variant="outlined">
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell><strong>Layer Name</strong></TableCell>
                  <TableCell><strong>Type</strong></TableCell>
                  <TableCell align="right"><strong>Parameters</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {trainingInfo.model_architecture.layers.map((layer, index) => (
                  <TableRow key={index}>
                    <TableCell>{layer.name}</TableCell>
                    <TableCell>
                      <Chip label={layer.type} size="small" />
                      {layer.units && ` (${layer.units} units)`}
                      {layer.rate && ` (${layer.rate * 100}% dropout)`}
                    </TableCell>
                    <TableCell align="right">
                      {layer.activation && <Chip label={layer.activation} size="small" color="primary" />}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </AccordionDetails>
      </Accordion>

      {/* Training Configuration */}
      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <CodeIcon sx={{ mr: 2 }} />
          <Typography variant="h6">4. Training Configuration</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                    Training Parameters
                  </Typography>
                  <Typography variant="body2">
                    <strong>Batch Size:</strong> {trainingInfo.training_configuration.batch_size}
                  </Typography>
                  <Typography variant="body2">
                    <strong>Max Epochs:</strong> {trainingInfo.training_configuration.max_epochs}
                  </Typography>
                  <Typography variant="body2">
                    <strong>Actual Epochs:</strong> {trainingInfo.training_configuration.actual_epochs_trained}
                  </Typography>
                  <Divider sx={{ my: 1 }} />
                  <Typography variant="body2">
                    <strong>Train/Test Split:</strong> {trainingInfo.training_configuration.data_split.train} / {trainingInfo.training_configuration.data_split.test}
                  </Typography>
                  <Typography variant="body2">
                    <strong>Validation:</strong> {trainingInfo.training_configuration.data_split.validation}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                    Early Stopping
                  </Typography>
                  <Typography variant="body2">
                    <strong>Enabled:</strong> {trainingInfo.training_configuration.early_stopping.enabled ? 'Yes ✅' : 'No'}
                  </Typography>
                  <Typography variant="body2">
                    <strong>Monitor:</strong> {trainingInfo.training_configuration.early_stopping.monitor}
                  </Typography>
                  <Typography variant="body2">
                    <strong>Patience:</strong> {trainingInfo.training_configuration.early_stopping.patience} epochs
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {trainingInfo.training_configuration.early_stopping.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12}>
              <Card variant="outlined" sx={{ bgcolor: 'info.light' }}>
                <CardContent>
                  <Typography variant="subtitle2" gutterBottom>
                    Model Checkpoint
                  </Typography>
                  <Typography variant="body2">
                    <strong>File:</strong> {trainingInfo.training_configuration.model_checkpoint.filename}
                  </Typography>
                  <Typography variant="body2">
                    <strong>Saves:</strong> Best model only (based on {trainingInfo.training_configuration.model_checkpoint.monitor})
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </AccordionDetails>
      </Accordion>

      {/* Training Results */}
      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <AssessmentIcon sx={{ mr: 2 }} />
          <Typography variant="h6">5. Training Results</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle2" color="text.secondary">
                    Execution Time
                  </Typography>
                  <Typography variant="h6">{trainingInfo.training_results.execution_time}</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle2" color="text.secondary">
                    Epochs Completed
                  </Typography>
                  <Typography variant="h6">{trainingInfo.training_results.epochs_completed} / {trainingInfo.training_configuration.max_epochs}</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle2" color="text.secondary">
                    Early Stopping
                  </Typography>
                  <Typography variant="h6">
                    {trainingInfo.training_results.early_stopping_triggered ? 'Triggered ✅' : 'Not Triggered'}
                  </Typography>
                  <Typography variant="caption">
                    Stopped at epoch {trainingInfo.training_results.stopped_at_epoch}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle2" color="text.secondary">
                    Best Epoch
                  </Typography>
                  <Typography variant="h6">{trainingInfo.training_results.best_epoch}</Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </AccordionDetails>
      </Accordion>

      {/* Performance Metrics */}
      <Accordion defaultExpanded>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <AssessmentIcon sx={{ mr: 2 }} />
          <Typography variant="h6">6. Performance Metrics</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <Card sx={{ bgcolor: 'primary.light', color: 'white' }}>
                <CardContent>
                  <Typography variant="subtitle2">
                    {trainingInfo.performance_metrics.rmse.description}
                  </Typography>
                  <Typography variant="h3">
                    {trainingInfo.performance_metrics.rmse.value.toFixed(2)}
                  </Typography>
                  <Typography variant="caption">
                    {trainingInfo.performance_metrics.rmse.unit}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={4}>
              <Card sx={{ bgcolor: 'secondary.light', color: 'white' }}>
                <CardContent>
                  <Typography variant="subtitle2">
                    {trainingInfo.performance_metrics.mae.description}
                  </Typography>
                  <Typography variant="h3">
                    {trainingInfo.performance_metrics.mae.value.toFixed(2)}
                  </Typography>
                  <Typography variant="caption">
                    {trainingInfo.performance_metrics.mae.unit}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={4}>
              <Card sx={{ bgcolor: 'warning.light' }}>
                <CardContent>
                  <Typography variant="subtitle2">
                    {trainingInfo.performance_metrics.r2_score.description}
                  </Typography>
                  <Typography variant="h3">
                    {trainingInfo.performance_metrics.r2_score.value.toFixed(4)}
                  </Typography>
                  <Typography variant="caption">
                    {trainingInfo.performance_metrics.r2_score.interpretation}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          <Alert severity="info" sx={{ mt: 2 }}>
            <strong>Summary:</strong> {trainingInfo.performance_metrics.summary}
          </Alert>
        </AccordionDetails>
      </Accordion>

      {/* Model Outputs */}
      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <StorageIcon sx={{ mr: 2 }} />
          <Typography variant="h6">7. Model Outputs</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <TableContainer component={Paper} variant="outlined">
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell><strong>File</strong></TableCell>
                  <TableCell><strong>Size</strong></TableCell>
                  <TableCell><strong>Description</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {trainingInfo.model_outputs.map((output, index) => (
                  <TableRow key={index}>
                    <TableCell><Chip label={output.file} size="small" /></TableCell>
                    <TableCell>{output.size}</TableCell>
                    <TableCell>{output.description}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </AccordionDetails>
      </Accordion>

      {/* Technology Stack */}
      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <CodeIcon sx={{ mr: 2 }} />
          <Typography variant="h6">8. Technology Stack</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={4}>
              <Typography variant="subtitle2" gutterBottom>Language</Typography>
              <Chip label={trainingInfo.technology_stack.language} color="primary" />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <Typography variant="subtitle2" gutterBottom>Deep Learning</Typography>
              <Chip label={trainingInfo.technology_stack.deep_learning} color="secondary" />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <Typography variant="subtitle2" gutterBottom>Scaling</Typography>
              <Chip label={trainingInfo.technology_stack.scaling} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle2" gutterBottom>Data Processing</Typography>
              <Stack direction="row" spacing={1}>
                {trainingInfo.technology_stack.data_processing.map((lib) => (
                  <Chip key={lib} label={lib} variant="outlined" />
                ))}
              </Stack>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle2" gutterBottom>Visualization</Typography>
              <Stack direction="row" spacing={1}>
                {trainingInfo.technology_stack.visualization.map((lib) => (
                  <Chip key={lib} label={lib} variant="outlined" />
                ))}
              </Stack>
            </Grid>
          </Grid>
        </AccordionDetails>
      </Accordion>

      {/* Visualizations Available */}
      <Card sx={{ mt: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            📊 Visualizations Available
          </Typography>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Navigate to the Charts page to view these visualizations:
          </Typography>
          <List dense>
            {trainingInfo.visualizations_available.map((viz, index) => (
              <ListItem key={index}>
                <Chip label={index + 1} size="small" color="primary" sx={{ mr: 2 }} />
                <ListItemText primary={viz} />
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>
    </Box>
  );
}
