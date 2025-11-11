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

@app.route('/api/architecture/explanation', methods=['GET'])
def get_architecture_explanation():
    """Get model architecture explanation markdown content"""
    try:
        explanation_path = os.path.join(BASE_DIR, 'MODEL_ARCHITECTURE_EXPLAINED.md')
        with open(explanation_path, 'r', encoding='utf-8') as f:
            content = f.read()
        return jsonify({'content': content})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/training/info', methods=['GET'])
def get_training_info():
    """Get comprehensive model training information"""
    try:
        training_info = {
            'title': 'Inventory Demand Forecasting using LSTM',
            'author': 'Omkar Gondkar',
            'dataset': {
                'name': 'retail_store_inventory.csv',
                'shape': [len(df), len(df.columns)],
                'total_records': len(df),
                'date_range': {
                    'start': df['Date'].min().strftime('%Y-%m-%d'),
                    'end': df['Date'].max().strftime('%Y-%m-%d')
                },
                'columns': list(df.columns),
                'sample_records': 5
            },
            'preprocessing': {
                'steps': [
                    {'step': 1, 'description': 'Convert Date column to datetime format'},
                    {'step': 2, 'description': 'Rename columns for consistency (Inventory Level → Inventory, Units Sold → Sales, etc.)'},
                    {'step': 3, 'description': 'Remove Store ID and Product ID columns'},
                    {'step': 4, 'description': 'Group by Date to aggregate daily sales'},
                    {'step': 5, 'description': 'Create temporal features: DayOfWeek (0-6) and Month (1-12)'},
                    {'step': 6, 'description': 'Create lag features: Lag_1 (previous day), Lag_7 (same day last week)'},
                    {'step': 7, 'description': 'Create rolling statistics: Rolling_Mean_7 (7-day moving average)'},
                    {'step': 8, 'description': 'Remove rows with missing values from lag features'},
                    {'step': 9, 'description': 'Apply MinMaxScaler (0-1) to all features'},
                    {'step': 10, 'description': 'Create sequences of 90 timesteps for LSTM input'}
                ],
                'features_engineered': ['DayOfWeek', 'Month', 'Lag_1', 'Lag_7', 'Rolling_Mean_7'],
                'scaling_method': 'MinMaxScaler (0-1 range)',
                'sequence_length': 90,
                'total_features': 6
            },
            'model_architecture': {
                'type': 'Sequential LSTM Neural Network',
                'input_shape': [90, 6],
                'layers': [
                    {'name': 'LSTM Layer 1', 'type': 'LSTM', 'units': 150, 'return_sequences': True, 'activation': 'tanh'},
                    {'name': 'Dropout 1', 'type': 'Dropout', 'rate': 0.1},
                    {'name': 'LSTM Layer 2', 'type': 'LSTM', 'units': 150, 'return_sequences': False, 'activation': 'tanh'},
                    {'name': 'Dropout 2', 'type': 'Dropout', 'rate': 0.1},
                    {'name': 'Dense Layer 1', 'type': 'Dense', 'units': 100, 'activation': 'relu'},
                    {'name': 'Output Layer', 'type': 'Dense', 'units': 1, 'activation': 'linear'}
                ],
                'total_parameters': config.get('total_params', 552301),
                'trainable_parameters': config.get('trainable_params', 552301),
                'optimizer': {'name': 'Adam', 'learning_rate': 0.001},
                'loss_function': 'Mean Squared Error (MSE)',
                'summary': f'{config.get("total_params", 552301):,} total parameters'
            },
            'training_configuration': {
                'batch_size': 64,
                'max_epochs': 100,
                'actual_epochs_trained': 93,
                'early_stopping': {
                    'enabled': True,
                    'monitor': 'val_loss',
                    'patience': 10,
                    'restore_best_weights': True,
                    'description': 'Stops training if validation loss does not improve for 10 epochs'
                },
                'model_checkpoint': {
                    'enabled': True,
                    'monitor': 'val_loss',
                    'save_best_only': True,
                    'filename': 'best_lstm_model.keras'
                },
                'data_split': {
                    'train': '80%',
                    'test': '20%',
                    'validation': '20% of training data'
                }
            },
            'training_results': {
                'execution_time': 'Approximately 45 minutes',
                'epochs_completed': 93,
                'early_stopping_triggered': True,
                'stopped_at_epoch': 93,
                'best_epoch': 'Epoch 83 (based on validation loss)'
            },
            'performance_metrics': {
                'rmse': {'value': config.get('rmse', 1008.76), 'description': 'Root Mean Squared Error', 'unit': 'units'},
                'mae': {'value': config.get('mae', 805.45), 'description': 'Mean Absolute Error', 'unit': 'units'},
                'r2_score': {'value': config.get('r2', -0.0065), 'description': 'R-squared Score', 'interpretation': 'Model fit quality'},
                'summary': f"RMSE: {config.get('rmse', 1008.76):.2f}, MAE: {config.get('mae', 805.45):.2f}, R²: {config.get('r2', -0.0065):.4f}"
            },
            'model_outputs': [
                {'file': 'lstm_inventory_forecasting_model.keras', 'size': '3.5 MB', 'description': 'Trained LSTM model'},
                {'file': 'best_lstm_model.keras', 'size': '3.5 MB', 'description': 'Best model checkpoint'},
                {'file': 'scaler.pkl', 'size': '869 bytes', 'description': 'MinMaxScaler object'},
                {'file': 'model_config.json', 'size': '~1 KB', 'description': 'Model metadata and metrics'}
            ],
            'visualizations_available': [
                'Sales Distribution Histogram',
                'Correlation Matrix Heatmap',
                'Daily Sales Trend Line Chart',
                'Sales by Category Bar Chart',
                'Sales by Region Pie Chart'
            ],
            'technology_stack': {
                'language': 'Python 3.x',
                'deep_learning': 'TensorFlow/Keras',
                'data_processing': ['Pandas', 'NumPy'],
                'visualization': ['Matplotlib', 'Seaborn'],
                'scaling': 'Scikit-learn (MinMaxScaler)'
            },
            'notebook_file': 'lstm_model_training.ipynb',
            'execution_date': '2024-11-11',
            'status': 'Training completed successfully ✅'
        }
        
        return jsonify(training_info)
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
    """Make multi-day predictions with multiple chart visualizations"""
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
            day_name = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][pred_date.dayofweek]
            predictions.append({
                'day': i + 1,
                'date': pred_date.strftime('%Y-%m-%d'),
                'day_name': day_name,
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
        
        # Generate multiple charts
        charts = {}
        
        # Chart 1: Line Chart with Historical Context (Last 30 days + Forecast)
        historical_days = min(30, len(daily_sales))
        historical_data = daily_sales.tail(historical_days)
        
        fig1, ax1 = plt.subplots(figsize=(14, 6))
        ax1.plot(range(len(historical_data)), historical_data['Units Sold'].values, 
                 label='Historical', color='steelblue', linewidth=2, marker='o', markersize=4)
        
        forecast_x = range(len(historical_data), len(historical_data) + len(predictions))
        forecast_y = [p['predicted_sales'] for p in predictions]
        ax1.plot(forecast_x, forecast_y, label='Forecast', color='red', 
                 linewidth=2, linestyle='--', marker='s', markersize=5)
        
        ax1.axvline(x=len(historical_data)-0.5, color='gray', linestyle=':', linewidth=2, label='Today')
        ax1.set_title(f'{days}-Day Sales Forecast with Historical Context', fontsize=16, fontweight='bold')
        ax1.set_xlabel('Days', fontsize=12)
        ax1.set_ylabel('Sales (Units)', fontsize=12)
        ax1.legend(loc='best', fontsize=10)
        ax1.grid(True, alpha=0.3)
        plt.tight_layout()
        charts['line_chart'] = fig_to_base64(fig1)
        
        # Chart 2: Bar Chart - Daily Forecast
        fig2, ax2 = plt.subplots(figsize=(14, 6))
        day_labels = [f"Day {p['day']}\n{p['day_name']}" for p in predictions]
        forecast_values = [p['predicted_sales'] for p in predictions]
        colors = plt.cm.viridis(np.linspace(0.3, 0.9, len(predictions)))
        
        bars = ax2.bar(day_labels, forecast_values, color=colors, edgecolor='black', linewidth=0.5)
        ax2.set_title(f'{days}-Day Forecast - Daily Breakdown', fontsize=16, fontweight='bold')
        ax2.set_xlabel('Forecast Days', fontsize=12)
        ax2.set_ylabel('Predicted Sales (Units)', fontsize=12)
        ax2.grid(True, alpha=0.3, axis='y')
        
        # Add value labels on bars
        for bar in bars:
            height = bar.get_height()
            ax2.text(bar.get_x() + bar.get_width()/2., height,
                    f'${height:.0f}', ha='center', va='bottom', fontsize=8)
        
        plt.xticks(rotation=45, ha='right')
        plt.tight_layout()
        charts['bar_chart'] = fig_to_base64(fig2)
        
        # Chart 3: Area Chart - Cumulative Forecast
        fig3, ax3 = plt.subplots(figsize=(14, 6))
        cumulative = np.cumsum(forecast_values)
        ax3.fill_between(range(len(predictions)), cumulative, alpha=0.4, color='green')
        ax3.plot(range(len(predictions)), cumulative, color='darkgreen', linewidth=2, marker='o')
        ax3.set_title(f'Cumulative Sales Forecast ({days} Days)', fontsize=16, fontweight='bold')
        ax3.set_xlabel('Days', fontsize=12)
        ax3.set_ylabel('Cumulative Sales (Units)', fontsize=12)
        ax3.grid(True, alpha=0.3)
        
        # Add labels
        ax3.set_xticks(range(len(predictions)))
        ax3.set_xticklabels([f"D{p['day']}" for p in predictions], rotation=0)
        plt.tight_layout()
        charts['area_chart'] = fig_to_base64(fig3)
        
        # Chart 4: Box Plot by Day of Week (if enough data)
        if len(predictions) >= 7:
            fig4, ax4 = plt.subplots(figsize=(12, 6))
            
            # Group predictions by day of week
            day_of_week_data = {}
            for p in predictions:
                day_name = p['day_name']
                if day_name not in day_of_week_data:
                    day_of_week_data[day_name] = []
                day_of_week_data[day_name].append(p['predicted_sales'])
            
            days_order = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
            box_data = [day_of_week_data.get(day, []) for day in days_order if day in day_of_week_data]
            box_labels = [day for day in days_order if day in day_of_week_data]
            
            bp = ax4.boxplot(box_data, labels=box_labels, patch_artist=True)
            for patch in bp['boxes']:
                patch.set_facecolor('lightblue')
            
            ax4.set_title('Forecast Distribution by Day of Week', fontsize=16, fontweight='bold')
            ax4.set_xlabel('Day of Week', fontsize=12)
            ax4.set_ylabel('Predicted Sales (Units)', fontsize=12)
            ax4.grid(True, alpha=0.3, axis='y')
            plt.tight_layout()
            charts['box_plot'] = fig_to_base64(fig4)
        
        # Calculate statistics
        pred_values = [p['predicted_sales'] for p in predictions]
        statistics = {
            'average': float(np.mean(pred_values)),
            'min': float(np.min(pred_values)),
            'max': float(np.max(pred_values)),
            'total': float(np.sum(pred_values)),
            'std_dev': float(np.std(pred_values))
        }
        
        return jsonify({
            'predictions': predictions,
            'days_forecasted': len(predictions),
            'model_used': 'LSTM',
            'statistics': statistics,
            'charts': charts,
            'chart': charts['line_chart']  # Main chart for backward compatibility
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    print("🚀 Starting Flask server...")
    print(f"Model path: {MODEL_PATH}")
    print(f"Data path: {DATA_PATH}")
    app.run(debug=True, host='0.0.0.0', port=5000)
