# Full-Stack Application Startup Guide

## ✅ Setup Complete!

All components have been successfully created and configured:
- ✅ Backend Flask API (app.py)
- ✅ LSTM Model trained and saved
- ✅ React Frontend with Vite
- ✅ All dependencies installed

## 🚀 Quick Start

### Option 1: Manual Start (Two Terminals)

#### Terminal 1 - Backend Server
```powershell
cd "C:\Projects\ANN CP\backend"
python app.py
```
The backend will start on **http://localhost:5000**

#### Terminal 2 - Frontend Dev Server
```powershell
cd "C:\Projects\ANN CP\frontend"
npm run dev
```
The frontend will start on **http://localhost:3000**

### Option 2: Automated Start (PowerShell Script)
```powershell
cd "C:\Projects\ANN CP"
.\start.ps1
```
This will launch both servers automatically.

## 📱 Access the Application

Once both servers are running:
- **Frontend UI**: http://localhost:3000
- **Backend API**: http://localhost:5000/api/health

The frontend will automatically proxy API requests to the backend.

## 🗂️ Application Pages

1. **Dashboard** (`/dashboard`) - Model metrics, dataset overview, system status
2. **Data Explorer** (`/data`) - Browse CSV data with pagination
3. **Charts** (`/charts`) - View 5 visualization charts from training data
4. **Predictions** (`/predictions`) - Single-day and multi-day forecasting

## 🔧 Tech Stack

### Backend
- Python 3.x
- Flask (REST API)
- TensorFlow/Keras (LSTM Model)
- Pandas (Data Processing)
- Matplotlib (Chart Generation)

### Frontend
- React 18
- Vite (Dev Server & Build Tool)
- Material-UI (Components)
- Axios (API Client)
- React Router (Navigation)

## 📊 Available API Endpoints

- `GET /api/health` - Health check
- `GET /api/model/info` - Model configuration & metrics
- `GET /api/data/overview` - Dataset statistics
- `GET /api/data/sample` - Paginated CSV data
- `GET /api/charts/sales-distribution` - Sales histogram
- `GET /api/charts/correlation-matrix` - Feature correlation
- `GET /api/charts/sales-trend` - Time series chart
- `GET /api/charts/category-sales` - Category breakdown
- `GET /api/charts/region-sales` - Regional distribution
- `POST /api/predict` - Single day prediction
- `POST /api/predict/multi-day` - Multi-day forecast

## 🎯 Model Information

- **Architecture**: LSTM Neural Network
- **Features**: Sales, DayOfWeek, Month, Lag_1, Lag_7, Rolling_Mean_7
- **Sequence Length**: 90 timesteps
- **Performance**: RMSE: 1008.76, MAE: 805.45, R²: -0.0065
- **Model File**: `lstm_inventory_forecasting_model.keras`

## 📦 Project Files

```
ANN CP/
├── backend/
│   └── app.py (314 lines - Flask API)
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── Layout.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── DataExplorer.jsx
│   │   │   ├── Charts.jsx
│   │   │   └── Predictions.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── index.jsx
│   │   ├── App.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── lstm_model_training.ipynb
├── lstm_inventory_forecasting_model.keras
├── best_lstm_model.keras
├── scaler.pkl
├── model_config.json
└── retail_store_inventory.csv
```

## 🛠️ Troubleshooting

### Backend won't start
- Ensure Python dependencies are installed: `pip install -r requirements.txt`
- Check that port 5000 is not already in use
- Verify model files exist in the root directory

### Frontend won't start
- Ensure Node.js is installed
- Run `npm install` in the frontend directory
- Check that port 3000 is not already in use

### API calls failing
- Verify backend is running on port 5000
- Check browser console for CORS errors
- Ensure `vite.config.js` proxy is configured correctly

### Model predictions not working
- Verify `lstm_inventory_forecasting_model.keras` exists
- Check `scaler.pkl` and `model_config.json` are present
- Review backend console for error messages

## 📈 Next Steps

1. **Test Predictions**: Navigate to the Predictions page and try forecasting
2. **Explore Data**: Browse through the CSV data in Data Explorer
3. **View Charts**: Check out the visualization charts
4. **Customize**: Modify the frontend components to add more features
5. **Deploy**: Build for production with `npm run build`

## 🎓 Development Commands

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Backend
- `python app.py` - Start Flask server
- `jupyter notebook` - Open training notebook

## 📝 Notes

- The frontend uses Vite for fast hot-module replacement (HMR)
- API responses include base64-encoded charts from matplotlib
- All routes redirect to `/dashboard` by default
- The application uses Material-UI's responsive grid system

---

**Application Status**: ✅ Ready to use!

Open http://localhost:3000 in your browser after starting both servers.
