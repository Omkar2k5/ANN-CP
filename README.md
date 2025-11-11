# 📊 Inventory Demand Forecasting System

<div align="center">

**A Full-Stack Machine Learning Application for Retail Inventory Forecasting**

[![Python](https://img.shields.io/badge/Python-3.10%2B-blue.svg)](https://www.python.org/)
[![TensorFlow](https://img.shields.io/badge/TensorFlow-2.16.1-orange.svg)](https://www.tensorflow.org/)
[![React](https://img.shields.io/badge/React-18.2-61DAFB.svg)](https://reactjs.org/)
[![Flask](https://img.shields.io/badge/Flask-3.1-000000.svg)](https://flask.palletsprojects.com/)
[![License](https://img.shields.io/badge/License-Educational-green.svg)](LICENSE)

[Features](#-key-features) • [Installation](#-installation-guide) • [Usage](#-usage-guide) • [Architecture](#-system-architecture) • [API Documentation](#-api-documentation)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [System Architecture](#-system-architecture)
- [Prerequisites](#-prerequisites)
- [Installation Guide](#-installation-guide)
- [Usage Guide](#-usage-guide)
- [Application Features](#-application-features)
- [Model Architecture](#-model-architecture)
- [API Documentation](#-api-documentation)
- [Data Visualization](#-data-visualization)
- [Model Performance](#-model-performance)
- [Project Structure](#-project-structure)
- [Troubleshooting](#-troubleshooting)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 Overview

The **Inventory Demand Forecasting System** is a comprehensive, production-ready full-stack application that leverages deep learning (LSTM neural networks) to predict retail inventory demand. This system combines state-of-the-art machine learning with modern web technologies to provide an intuitive, interactive platform for sales forecasting and inventory management.

### Technology Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | React 18.2 + Material-UI | User interface and visualization |
| **Backend** | Flask 3.1 + Flask-CORS | REST API and model serving |
| **Machine Learning** | TensorFlow 2.16 + Keras | LSTM model for time series forecasting |
| **Data Processing** | Pandas + NumPy | Data manipulation and feature engineering |
| **Visualization** | Matplotlib + Seaborn + Recharts | Static and interactive charts |

---

## ✨ Key Features

### 🖥️ **Web Application**
- **Interactive Dashboard** - Real-time model metrics and dataset statistics
- **Data Explorer** - Paginated view of 121,000+ records with sorting capabilities
- **Visual Analytics** - 5 distinct chart types generated from Python
- **Predictive Interface** - Single-day and multi-day sales forecasting
- **Responsive Design** - Material-UI components optimized for all devices

### 🤖 **Machine Learning**
- **LSTM Architecture** - Deep learning model with 552K trainable parameters
- **Time Series Forecasting** - 90-day lookback for next-day prediction
- **Feature Engineering** - Temporal features, lag variables, rolling statistics
- **Model Persistence** - Multiple export formats (.keras, SavedModel)
- **Scalable Inference** - REST API for real-time predictions

### 📊 **Data Analysis**
- **Comprehensive EDA** - Statistical summaries and correlation analysis
- **Multiple Visualizations** - Distribution plots, trends, heatmaps
- **Data Quality Metrics** - Missing value detection and data profiling
- **Export Capabilities** - Downloadable predictions and reports

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        Client Browser                            │
│                     (http://localhost:3000)                      │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             │ HTTP/REST API
                             │
┌────────────────────────────▼────────────────────────────────────┐
│                     React Frontend (Port 3000)                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐  │
│  │  Dashboard   │  │ Data Explorer│  │    Predictions       │  │
│  └──────────────┘  └──────────────┘  └──────────────────────┘  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │           Charts & Visualizations Component              │  │
│  └──────────────────────────────────────────────────────────┘  │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             │ Axios HTTP Client
                             │
┌────────────────────────────▼────────────────────────────────────┐
│                   Flask Backend (Port 5000)                      │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              REST API Endpoints (11 routes)              │  │
│  └──────────────────────────────────────────────────────────┘  │
│  ┌────────────┐  ┌────────────┐  ┌────────────────────────┐  │
│  │ Data Layer │  │Chart Engine│  │  Prediction Service    │  │
│  └────────────┘  └────────────┘  └────────────────────────┘  │
└────────────────────────────┬────────────────────────────────────┘
                             │
                    ┌────────┴────────┐
                    │                 │
┌───────────────────▼──┐  ┌──────────▼────────────┐
│  LSTM Model          │  │  CSV Dataset          │
│  (.keras + scaler)   │  │  (121K+ records)      │
└──────────────────────┘  └───────────────────────┘
```

---

## 🔧 Prerequisites

Before installation, ensure you have the following software installed:

### Required Software

| Software | Minimum Version | Purpose | Download Link |
|----------|----------------|---------|---------------|
| **Python** | 3.10 or higher | Backend runtime & ML model | [python.org](https://www.python.org/downloads/) |
| **Node.js** | 16.x or higher | Frontend runtime | [nodejs.org](https://nodejs.org/) |
| **npm** | 8.x or higher | Package manager (included with Node.js) | - |
| **Git** | Latest | Version control (optional) | [git-scm.com](https://git-scm.com/) |

### Verify Installation

```bash
# Check Python version
python --version
# Expected output: Python 3.10.x or higher

# Check Node.js version
node --version
# Expected output: v16.x.x or higher

# Check npm version
npm --version
# Expected output: 8.x.x or higher
```

---

## 📥 Installation Guide

Follow these steps to set up the application on your local machine.

### Step 1: Clone or Download the Repository

```bash
# If using Git
git clone <repository-url>
cd "ANN CP"

# Or download and extract the ZIP file, then navigate to the folder
cd "path/to/ANN CP"
```

### Step 2: Install Python Dependencies

```bash
# Install all required Python packages
pip install -r requirements.txt
```

**Expected Output:**
```
Successfully installed flask-3.1.0 flask-cors-5.0.0 tensorflow-2.16.1 ...
```

### Step 3: Install Frontend Dependencies

```bash
# Navigate to frontend directory
cd frontend

# Install Node.js packages (this may take 5-10 minutes)
npm install

# Return to project root
cd ..
```

**Expected Output:**
```
added 1500+ packages in 5m
```

### Step 4: Verify Model Files

Ensure these files exist in the project root:

- ✅ `lstm_inventory_forecasting_model.keras` (3.5 MB)
- ✅ `scaler.pkl` (869 bytes)
- ✅ `model_config.json` (153 bytes)
- ✅ `retail_store_inventory.csv` (6.2 MB)

---

## 🚀 Usage Guide

### Method 1: Quick Start with PowerShell Script (Recommended)

**For Windows Users:**

```powershell
# Run the automated startup script
.\start.ps1
```

This script will:
1. ✅ Start the Flask backend server on port 5000
2. ✅ Start the React development server on port 3000
3. ✅ Automatically open your default browser to the application

**Wait 10-15 seconds** for both servers to initialize, then the browser will open automatically.

---

### Method 2: Manual Start (All Platforms)

**Open TWO separate terminal windows:**

#### Terminal 1: Start Backend Server

```bash
# Navigate to backend directory
cd backend

# Start Flask server
python app.py
```

**Expected Output:**
```
Loading model...
Loading scaler...
Loading config...
Loading data...
✅ All resources loaded successfully!
🚀 Starting Flask server...
 * Running on http://127.0.0.1:5000
 * Running on http://192.168.x.x:5000
```

**✅ Backend is ready when you see:** `Running on http://127.0.0.1:5000`

---

#### Terminal 2: Start Frontend Server

```bash
# Navigate to frontend directory (from project root)
cd frontend

# Start React development server
npm start
```

**Expected Output:**
```
Compiled successfully!

You can now view inventory-forecasting-frontend in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000
```

**✅ Frontend is ready when the browser opens automatically**

---

### Accessing the Application

Once both servers are running:

| Service | URL | Description |
|---------|-----|-------------|
| **Web Application** | http://localhost:3000 | Main user interface |
| **API Health Check** | http://localhost:5000/api/health | Backend status endpoint |
| **API Documentation** | http://localhost:5000/api/model/info | Model configuration |

---

## 🎨 Application Features

### 1. 📊 Dashboard

**URL:** `http://localhost:3000/dashboard`

The dashboard provides a comprehensive overview of the system:

#### Key Metrics Display
- **Total Records:** 121,000+ inventory records
- **Model RMSE:** Root Mean Square Error metric
- **Model MAE:** Mean Absolute Error metric  
- **Date Range:** Data coverage period (2021-2024)

#### System Information Cards
- **Model Configuration:** LSTM architecture details
- **Dataset Statistics:** Data quality and completeness
- **System Health:** Backend and model status

**Features:**
- Real-time metric updates
- Color-coded status indicators
- Responsive grid layout
- Material-UI card components

---

### 2. 🗂️ Data Explorer

**URL:** `http://localhost:3000/data`

Browse the complete retail inventory dataset with advanced features:

#### Capabilities
- **Pagination:** View 10, 25, 50, or 100 records per page
- **Navigation:** Next/Previous page controls
- **Data Display:** All 15 columns from the CSV file
- **Formatting:** Number formatting for better readability
- **Sticky Headers:** Column headers remain visible while scrolling

#### Dataset Columns
| Column | Type | Description |
|--------|------|-------------|
| Date | DateTime | Transaction date |
| Category | String | Product category |
| Region | String | Geographic region |
| Units Sold | Integer | Sales quantity |
| Inventory Level | Integer | Stock quantity |
| Price | Float | Unit price |
| ... | ... | Additional columns |

---

### 3. 📈 Charts & Visualizations

**URL:** `http://localhost:3000/charts`

View professional data visualizations generated using Python's matplotlib and seaborn:

#### Available Charts

##### 1. **Sales Distribution Histogram**
- Shows frequency distribution of sales
- Includes kernel density estimation (KDE) curve
- Helps identify sales patterns and outliers

##### 2. **Sales Trend Over Time**
- Line chart showing daily sales from 2021-2024
- Reveals seasonal patterns and trends
- Useful for identifying growth trajectories

##### 3. **Correlation Matrix Heatmap**
- Shows relationships between numerical features
- Color-coded correlation coefficients
- Helps identify feature importance

##### 4. **Sales by Category**
- Bar chart comparing product categories
- Sorted by total sales volume
- Identifies top-performing categories

##### 5. **Sales by Region**
- Pie chart showing regional distribution
- Percentage breakdown by geography
- Helps with regional planning

**Features:**
- Refresh individual charts or all at once
- High-resolution images (300 DPI)
- Base64-encoded for fast loading
- Responsive image scaling

---

### 4. 🔮 Predictions

**URL:** `http://localhost:3000/predictions`

Make sales forecasts using the trained LSTM model:

#### Single Day Prediction

**Steps:**
1. Click "Predict Next Day" button
2. Wait 2-3 seconds for model inference
3. View prediction with confidence metrics

**Output Includes:**
- Prediction date
- Forecasted sales (units)
- Model RMSE and MAE
- Last data date used

#### Multi-Day Forecast

**Steps:**
1. Enter number of days (1-30)
2. Click "Forecast X Days" button
3. Wait for predictions to generate
4. View interactive chart and detailed table

**Visualizations:**
- **Line Chart:** Interactive Recharts visualization
- **Data Table:** Daily breakdown with dates
- **Statistics:** Average daily forecast

**Features:**
- Real-time predictions via REST API
- Error handling and loading states
- Model confidence indicators
- Downloadable results (coming soon)

---

## 🧠 Model Architecture

### LSTM Neural Network

```
Input Layer (90 timesteps × 6 features)
           ↓
    LSTM Layer 1 (150 units, ReLU)
           ↓
    Dropout (10% rate)
           ↓
    LSTM Layer 2 (150 units, ReLU)
           ↓
    Dropout (10% rate)
           ↓
    Dense Layer (100 units, ReLU)
           ↓
    Output Layer (1 unit)
           ↓
    Predicted Sales
```

### Model Specifications

| Parameter | Value |
|-----------|-------|
| **Total Parameters** | 552,301 trainable |
| **Input Sequence Length** | 90 days |
| **Input Features** | 6 (Sales, DayOfWeek, Month, Lag_1, Lag_7, Rolling_Mean_7) |
| **Output** | Next day sales prediction |
| **Optimizer** | Adam (learning_rate=0.0005) |
| **Loss Function** | Mean Squared Error (MSE) |
| **Batch Size** | 64 |
| **Training Epochs** | 93 (early stopping) |

### Feature Engineering

| Feature | Description | Type |
|---------|-------------|------|
| **Sales** | Historical sales data | Target variable |
| **DayOfWeek** | Day of week (0-6) | Temporal |
| **Month** | Month of year (1-12) | Temporal |
| **Lag_1** | Sales from 1 day ago | Lag feature |
| **Lag_7** | Sales from 7 days ago | Lag feature |
| **Rolling_Mean_7** | 7-day rolling average | Statistical |

---

## 🔌 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### Health & Configuration

| Method | Endpoint | Description | Response |
|--------|----------|-------------|----------|
| GET | `/health` | System health check | `{ status, model_loaded, data_loaded }` |
| GET | `/model/info` | Model configuration | `{ sequence_length, num_features, rmse, mae, r2 }` |

#### Data Retrieval

| Method | Endpoint | Parameters | Description |
|--------|----------|------------|-------------|
| GET | `/data/overview` | - | Dataset statistics and summary |
| GET | `/data/sample` | `?limit=100&offset=0` | Paginated data sample |

#### Visualizations

All chart endpoints return base64-encoded PNG images.

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/charts/sales-distribution` | Sales histogram with KDE |
| GET | `/charts/correlation-matrix` | Feature correlation heatmap |
| GET | `/charts/sales-trend` | Time series line chart |
| GET | `/charts/category-sales` | Category bar chart |
| GET | `/charts/region-sales` | Region pie chart |

#### Predictions

| Method | Endpoint | Request Body | Description |
|--------|----------|--------------|-------------|
| POST | `/predict` | `{}` | Single day prediction |
| POST | `/predict/multi-day` | `{ "days": 7 }` | Multi-day forecast (max 30) |

### Example API Calls

```bash
# Health check
curl http://localhost:5000/api/health

# Get model info
curl http://localhost:5000/api/model/info

# Single day prediction
curl -X POST http://localhost:5000/api/predict \
  -H "Content-Type: application/json"

# Multi-day forecast
curl -X POST http://localhost:5000/api/predict/multi-day \
  -H "Content-Type: application/json" \
  -d '{"days": 7}'
```

---

## 📊 Data Visualization

### Sample Charts

The application generates the following visualizations:

#### 1. Sales Distribution
- **Type:** Histogram with KDE overlay
- **Purpose:** Understand sales frequency distribution
- **Insights:** Identify common sales ranges and outliers

#### 2. Time Series Trend
- **Type:** Line chart
- **Purpose:** Visualize sales over time
- **Insights:** Seasonal patterns, trends, anomalies

#### 3. Correlation Analysis
- **Type:** Heatmap
- **Purpose:** Feature relationship analysis
- **Insights:** Feature importance and multicollinearity

#### 4. Category Performance
- **Type:** Bar chart
- **Purpose:** Compare product categories
- **Insights:** Top performers and underperformers

#### 5. Regional Distribution
- **Type:** Pie chart
- **Purpose:** Geographic sales breakdown
- **Insights:** Regional market share

---

## 📈 Model Performance

### Evaluation Metrics

| Metric | Value | Interpretation |
|--------|-------|----------------|
| **RMSE** | 1008.69 | Average prediction error in units |
| **MAE** | 805.22 | Mean absolute deviation from actual sales |
| **R²** | -0.0064 | Coefficient of determination |

### Training Configuration

| Parameter | Value |
|-----------|-------|
| Training Set | 80% of data |
| Validation Set | 10% of data |
| Test Set | 20% of data |
| Early Stopping Patience | 20 epochs |
| Best Epoch | 93 |

### Dataset Statistics

| Metric | Value |
|--------|-------|
| Total Records | 121,000+ |
| Date Range | 2021-01-01 to 2024-12-31 |
| Features | 15 columns |
| Missing Values | 0 |
| Data Quality | 100% complete |

---

## 📁 Project Structure

```
ANN CP/
│
├── backend/                          # Flask Backend
│   ├── app.py                        # Main Flask application (343 lines)
│   └── .gitignore                    # Backend-specific ignores
│
├── frontend/                         # React Frontend
│   ├── public/
│   │   └── index.html               # HTML template
│   ├── src/
│   │   ├── components/
│   │   │   └── Layout.js           # Navigation layout
│   │   ├── pages/
│   │   │   ├── Dashboard.js        # Dashboard page
│   │   │   ├── DataExplorer.js     # Data table viewer
│   │   │   ├── Charts.js           # Chart viewer
│   │   │   └── Predictions.js      # Prediction interface
│   │   ├── services/
│   │   │   └── api.js              # API client
│   │   ├── App.js                  # Main React app
│   │   ├── index.js                # Entry point
│   │   └── index.css               # Global styles
│   ├── package.json                # NPM dependencies
│   └── .gitignore                  # Frontend-specific ignores
│
├── Model Files/                     # Trained Models
│   ├── lstm_inventory_forecasting_model.keras  # Main model (3.5 MB)
│   ├── best_lstm_model.keras                   # Best checkpoint (3.5 MB)
│   ├── lstm_model_savedmodel/                  # SavedModel export
│   ├── scaler.pkl                              # Data scaler (869 B)
│   └── model_config.json                       # Model metadata (153 B)
│
├── Data/                            # Dataset
│   └── retail_store_inventory.csv  # Training data (6.2 MB, 121K+ records)
│
├── Notebooks/                       # Jupyter Notebooks
│   ├── inventory_forecasting.ipynb              # Main notebook
│   └── inventory_forecasting_executed.ipynb     # Executed with outputs
│
├── Documentation/                   # Project Documentation
│   ├── README.md                   # This file (comprehensive guide)
│   ├── FULLSTACK_README.md         # Technical documentation
│   ├── QUICKSTART.md               # Quick start guide
│   └── PROJECT_SUMMARY.md          # Project overview
│
├── Scripts/                         # Utility Scripts
│   ├── start.ps1                   # PowerShell startup script
│   └── main.py                     # Original training script
│
├── requirements.txt                # Python dependencies
├── .gitignore                      # Root gitignore
└── LICENSE                         # License file

Total Files: 40+
Total Lines of Code: ~3000+
```

---

## 🔧 Troubleshooting

### Common Issues and Solutions

#### 1. Backend Fails to Start

**Symptoms:**
- Error: "No module named 'flask'"
- Error: "Model file not found"

**Solutions:**
```bash
# Reinstall Python dependencies
pip install --upgrade -r requirements.txt

# Verify model files exist
ls lstm_inventory_forecasting_model.keras
ls scaler.pkl
ls model_config.json

# Check Python version
python --version  # Should be 3.10+
```

---

#### 2. Frontend Won't Start

**Symptoms:**
- Error: "npm: command not found"
- Error: "Cannot find module 'react'"

**Solutions:**
```bash
# Install Node.js from nodejs.org

# Clear npm cache and reinstall
cd frontend
rm -rf node_modules package-lock.json
npm cache clean --force
npm install

# Check Node version
node --version  # Should be 16+
```

---

#### 3. CORS Errors in Browser

**Symptoms:**
- "Access-Control-Allow-Origin" error
- Frontend can't connect to backend

**Solutions:**
```bash
# Ensure backend is running first
cd backend
python app.py

# Verify Flask-CORS is installed
pip show flask-cors

# Check backend is on port 5000
curl http://localhost:5000/api/health
```

---

#### 4. Port Already in Use

**Symptoms:**
- "Port 3000 is already in use"
- "Port 5000 is already in use"

**Solutions:**

**Windows:**
```powershell
# Find and kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <process_id> /F

# Find and kill process on port 3000
netstat -ano | findstr :3000
taskkill /PID <process_id> /F
```

**Mac/Linux:**
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

---

#### 5. Model Prediction Errors

**Symptoms:**
- "Model prediction failed"
- Very slow predictions

**Solutions:**
```bash
# Verify TensorFlow installation
pip show tensorflow

# Check TensorFlow version
python -c "import tensorflow as tf; print(tf.__version__)"

# Reinstall TensorFlow
pip uninstall tensorflow
pip install tensorflow==2.16.1

# Test model loading
python -c "from tensorflow.keras.models import load_model; load_model('lstm_inventory_forecasting_model.keras')"
```

---

#### 6. Charts Not Loading

**Symptoms:**
- Blank chart areas
- "Error loading chart" message

**Solutions:**
```bash
# Verify matplotlib is installed
pip show matplotlib

# Check backend logs for errors
# Restart backend server

# Test chart endpoint directly
curl http://localhost:5000/api/charts/sales-distribution
```

---

### Getting Help

If you encounter issues not covered here:

1. **Check Logs:** Review terminal output for error messages
2. **Browser Console:** Press F12 and check the Console tab
3. **Documentation:** Read `FULLSTACK_README.md` for detailed technical info
4. **Verify Setup:** Ensure all prerequisites are met
5. **Clean Installation:** Remove node_modules and reinstall

---

## 🤝 Contributing

### Development Guidelines

1. **Fork the Repository**
2. **Create a Feature Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Make Your Changes**
4. **Test Thoroughly**
5. **Submit a Pull Request**

### Code Style

- **Python:** Follow PEP 8 guidelines
- **JavaScript:** Use ESLint configuration
- **React:** Use functional components with hooks
- **Comments:** Document complex logic

---

## 📄 License

This project is developed for **educational purposes**.

**Author:** Omkar Gondkar  
**Last Updated:** November 11, 2025  
**Version:** 1.0.0

---

## 🙏 Acknowledgments

- **TensorFlow Team** for the deep learning framework
- **React Team** for the frontend library
- **Material-UI** for the component library
- **Flask Team** for the web framework

---

## 📞 Contact & Support

For questions, issues, or contributions:

- **Documentation:** See `FULLSTACK_README.md`, `QUICKSTART.md`
- **Issues:** Check troubleshooting section above
- **Technical Details:** Review `PROJECT_SUMMARY.md`

---

<div align="center">

**⭐ If you find this project useful, please consider giving it a star! ⭐**

Made with ❤️ by Omkar Gondkar

</div>
