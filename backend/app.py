"""
Flask Backend API for Inventory Forecasting
"""
import os
import json
import pickle
import base64
from io import BytesIO
from datetime import datetime, timedelta

import pandas as pd
import numpy as np
import matplotlib
matplotlib.use('Agg')  # Non-interactive backend
import matplotlib.pyplot as plt
import seaborn as sns
from flask import Flask, jsonify, request
from flask_cors import CORS
from tensorflow.keras.models import load_model

app = Flask(__name__)
CORS(app)

# Configuration
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL_PATH = os.path.join(BASE_DIR, 'lstm_inventory_forecasting_model.keras')
SCALER_PATH = os.path.join(BASE_DIR, 'scaler.pkl')
CONFIG_PATH = os.path.join(BASE_DIR, 'model_config.json')
DATA_PATH = os.path.join(BASE_DIR, 'retail_store_inventory.csv')

# Global variables
model = None
scaler = None
config = None
df = None

def load_resources():
    """Load model, scaler, config, and data"""
    global model, scaler, config, df
    
    print("Loading model...")
    model = load_model(MODEL_PATH)
    
    print("Loading scaler...")
    with open(SCALER_PATH, 'rb') as f:
        scaler = pickle.load(f)
    
    print("Loading config...")
    with open(CONFIG_PATH, 'r') as f:
        config = json.load(f)
    
    print("Loading data...")
    df = pd.read_csv(DATA_PATH)
    df['Date'] = pd.to_datetime(df['Date'])
    
    print("✅ All resources loaded successfully!")

# Load resources on startup
load_resources()

def fig_to_base64(fig):
    """Convert matplotlib figure to base64 string"""
    buf = BytesIO()
    fig.savefig(buf, format='png', bbox_inches='tight', dpi=100)
    buf.seek(0)
    img_str = base64.b64encode(buf.read()).decode('utf-8')
    plt.close(fig)
    return img_str

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'model_loaded': model is not None,
        'data_loaded': df is not None
    })

@app.route('/api/data/overview', methods=['GET'])
def get_data_overview():
    """Get dataset overview statistics"""
    try:
        overview = {
            'total_records': int(len(df)),
            'date_range': {
                'start': df['Date'].min().strftime('%Y-%m-%d'),
                'end': df['Date'].max().strftime('%Y-%m-%d')
            },
            'columns': list(df.columns),
            'summary_stats': df.describe().to_dict(),
            'missing_values': df.isnull().sum().to_dict()
        }
        return jsonify(overview)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/data/sample', methods=['GET'])
def get_data_sample():
    """Get sample of the dataset"""
    try:
        limit = request.args.get('limit', 100, type=int)
        offset = request.args.get('offset', 0, type=int)
        
        sample_df = df.iloc[offset:offset+limit].copy()
        sample_df['Date'] = sample_df['Date'].dt.strftime('%Y-%m-%d')
        
        return jsonify({
            'data': sample_df.to_dict('records'),
            'total': len(df),
            'offset': offset,
            'limit': limit
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/model/info', methods=['GET'])
def get_model_info():
    """Get model configuration and performance metrics"""
    try:
        return jsonify(config)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/charts/sales-distribution', methods=['GET'])
def get_sales_distribution():
    """Generate sales distribution histogram"""
    try:
        fig, ax = plt.subplots(figsize=(10, 6))
        sns.histplot(df['Units Sold'], bins=30, color='skyblue', kde=True, ax=ax)
        ax.set_title('Sales Distribution', fontsize=16)
        ax.set_xlabel('Units Sold')
        ax.set_ylabel('Frequency')
        ax.grid(True, alpha=0.3)
        
        img_str = fig_to_base64(fig)
        return jsonify({'image': img_str})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/charts/correlation-matrix', methods=['GET'])
def get_correlation_matrix():
    """Generate correlation matrix heatmap"""
    try:
        numeric_df = df.select_dtypes(include=[np.number])
        corr_matrix = numeric_df.corr()
        
        fig, ax = plt.subplots(figsize=(12, 8))
        sns.heatmap(corr_matrix, annot=True, cmap='coolwarm', fmt='.2f', ax=ax)
        ax.set_title('Correlation Matrix', fontsize=16)
        plt.tight_layout()
        
        img_str = fig_to_base64(fig)
        return jsonify({'image': img_str})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/charts/sales-trend', methods=['GET'])
def get_sales_trend():
    """Generate sales trend over time"""
    try:
        daily_sales = df.groupby('Date')['Units Sold'].sum().reset_index()
        
        fig, ax = plt.subplots(figsize=(14, 6))
        ax.plot(daily_sales['Date'], daily_sales['Units Sold'], color='steelblue', linewidth=1.5)
        ax.set_title('Daily Sales Trend', fontsize=16)
        ax.set_xlabel('Date')
        ax.set_ylabel('Units Sold')
        ax.grid(True, alpha=0.3)
        plt.xticks(rotation=45)
        plt.tight_layout()
        
        img_str = fig_to_base64(fig)
        return jsonify({'image': img_str})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/charts/category-sales', methods=['GET'])
def get_category_sales():
    """Generate sales by category bar chart"""
    try:
        category_sales = df.groupby('Category')['Units Sold'].sum().sort_values(ascending=False)
        
        fig, ax = plt.subplots(figsize=(10, 6))
        category_sales.plot(kind='bar', color='coral', ax=ax)
        ax.set_title('Sales by Category', fontsize=16)
        ax.set_xlabel('Category')
        ax.set_ylabel('Total Units Sold')
        ax.grid(True, alpha=0.3, axis='y')
        plt.xticks(rotation=45, ha='right')
        plt.tight_layout()
        
        img_str = fig_to_base64(fig)
        return jsonify({'image': img_str})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/charts/region-sales', methods=['GET'])
def get_region_sales():
    """Generate sales by region pie chart"""
    try:
        region_sales = df.groupby('Region')['Units Sold'].sum()
        
        fig, ax = plt.subplots(figsize=(10, 8))
        colors = plt.cm.Set3(range(len(region_sales)))
        ax.pie(region_sales, labels=region_sales.index, autopct='%1.1f%%', colors=colors, startangle=90)
        ax.set_title('Sales Distribution by Region', fontsize=16)
        
        img_str = fig_to_base64(fig)
        return jsonify({'image': img_str})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/predict', methods=['POST'])
def predict():
    """Make sales prediction"""
    try:
        df_temp = df.copy()
        df_temp = df_temp.sort_values('Date')
        daily_sales = df_temp.groupby('Date')['Units Sold'].sum().reset_index()
        daily_sales.set_index('Date', inplace=True)
        
        daily_sales['DayOfWeek'] = daily_sales.index.dayofweek
        daily_sales['Month'] = daily_sales.index.month
        daily_sales['Lag_1'] = daily_sales['Units Sold'].shift(1)
        daily_sales['Lag_7'] = daily_sales['Units Sold'].shift(7)
        daily_sales['Rolling_Mean_7'] = daily_sales['Units Sold'].rolling(window=7).mean()
        daily_sales.dropna(inplace=True)
        
        last_90_days = daily_sales.tail(90).values
        scaled_data = scaler.transform(last_90_days)
        X_pred = scaled_data.reshape(1, 90, 6)
        
        prediction_scaled = model.predict(X_pred, verbose=0)
        prediction_full = np.column_stack((prediction_scaled, np.zeros((1, 5))))
        prediction = scaler.inverse_transform(prediction_full)[0, 0]
        
        last_date = df['Date'].max()
        prediction_date = (last_date + timedelta(days=1)).strftime('%Y-%m-%d')
        
        return jsonify({
            'prediction': float(prediction),
            'prediction_date': prediction_date,
            'last_data_date': last_date.strftime('%Y-%m-%d'),
            'confidence': 'medium',
            'model_metrics': {
                'rmse': config['rmse'],
                'mae': config['mae'],
                'r2': config['r2']
            }
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/predict/multi-day', methods=['POST'])
def predict_multi_day():
    """Make multi-day predictions"""
    try:
        data = request.json
        days = data.get('days', 7)
        
        df_temp = df.copy()
        df_temp = df_temp.sort_values('Date')
        daily_sales = df_temp.groupby('Date')['Units Sold'].sum().reset_index()
        daily_sales.set_index('Date', inplace=True)
        
        daily_sales['DayOfWeek'] = daily_sales.index.dayofweek
        daily_sales['Month'] = daily_sales.index.month
        daily_sales['Lag_1'] = daily_sales['Units Sold'].shift(1)
        daily_sales['Lag_7'] = daily_sales['Units Sold'].shift(7)
        daily_sales['Rolling_Mean_7'] = daily_sales['Units Sold'].rolling(window=7).mean()
        daily_sales.dropna(inplace=True)
        
        predictions = []
        current_data = daily_sales.copy()
        last_date = df['Date'].max()
        
        for i in range(min(days, 30)):
            last_90_days = current_data.tail(90).values
            scaled_data = scaler.transform(last_90_days)
            X_pred = scaled_data.reshape(1, 90, 6)
            
            prediction_scaled = model.predict(X_pred, verbose=0)
            prediction_full = np.column_stack((prediction_scaled, np.zeros((1, 5))))
            prediction = scaler.inverse_transform(prediction_full)[0, 0]
            
            pred_date = last_date + timedelta(days=i+1)
            predictions.append({
                'date': pred_date.strftime('%Y-%m-%d'),
                'predicted_sales': float(prediction)
            })
            
            new_row = pd.DataFrame({
                'Units Sold': [prediction],
                'DayOfWeek': [pred_date.dayofweek],
                'Month': [pred_date.month],
                'Lag_1': [current_data['Units Sold'].iloc[-1]],
                'Lag_7': [current_data['Units Sold'].iloc[-7] if len(current_data) >= 7 else prediction],
                'Rolling_Mean_7': [current_data['Units Sold'].tail(7).mean()]
            }, index=[pred_date])
            
            current_data = pd.concat([current_data, new_row])
        
        return jsonify({
            'predictions': predictions,
            'days': len(predictions)
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    print("🚀 Starting Flask server...")
    print(f"Model path: {MODEL_PATH}")
    print(f"Data path: {DATA_PATH}")
    app.run(debug=True, host='0.0.0.0', port=5000)
