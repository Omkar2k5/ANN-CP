"""
Inventory Demand Forecasting & Analysis
---------------------------------------
Full pipeline for analyzing and forecasting retail store demand using:
- Exploratory Data Analysis (EDA)
- Feature Engineering
- LSTM (ANN-based forecasting)
- Prophet (Statistical forecasting)
- Linear Regression (Baseline)
Author: Omkar Gondkar (based on Kaggle implementation)
"""

# ============================================================
# 1. Import Libraries
# ============================================================
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
import warnings
warnings.filterwarnings("ignore")

from sklearn.preprocessing import StandardScaler, MinMaxScaler, LabelEncoder
from sklearn.model_selection import train_test_split
from sklearn.metrics import (
    r2_score, mean_squared_error, mean_absolute_error
)
from sklearn.linear_model import LinearRegression

# Deep Learning (ANN)
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import LSTM, Dense, Dropout
from tensorflow.keras.optimizers import Adam
from tensorflow.keras.callbacks import EarlyStopping

# Prophet (Statistical Forecasting)
from prophet import Prophet

# ============================================================
# 2. Load Dataset
# ============================================================
df = pd.read_csv("retail_store_inventory.csv")  # Adjust path if needed
print("✅ Data loaded successfully\n", df.head())

# ============================================================
# 3. Data Preprocessing
# ============================================================
df['Date'] = pd.to_datetime(df['Date'])
df = df.rename(columns={
    'Inventory Level': 'Inventory',
    'Units Sold': 'Sales',
    'Units Ordered': 'Orders',
    'Demand Forecast': 'Demand',
    'Weather Condition': 'Weather',
    'Holiday/Promotion': 'Promotion',
    'Competitor Pricing': 'Competitor Price'
})
df.drop(columns=['Store ID', 'Product ID'], inplace=True)

# ============================================================
# 4. Exploratory Data Analysis (Basic Visuals)
# ============================================================
plt.figure(figsize=(10, 6))
sns.histplot(df['Sales'], bins=20, color='skyblue', kde=True)
plt.title("Sales Distribution")
plt.show()

corr_matrix = df.select_dtypes(include=[np.number]).corr()
plt.figure(figsize=(10, 8))
sns.heatmap(corr_matrix, annot=True, cmap="coolwarm")
plt.title("Correlation Matrix")
plt.show()

# ============================================================
# 5. LSTM MODEL (ANN-based)
# ============================================================
print("\n🚀 Training LSTM Model...")

df_lstm = df.copy()
df_lstm = df_lstm.sort_values('Date')
daily_sales = df_lstm.groupby('Date')['Sales'].sum().reset_index()
daily_sales.set_index('Date', inplace=True)

# Feature Engineering
daily_sales['DayOfWeek'] = daily_sales.index.dayofweek
daily_sales['Month'] = daily_sales.index.month
daily_sales['Lag_1'] = daily_sales['Sales'].shift(1)
daily_sales['Lag_7'] = daily_sales['Sales'].shift(7)
daily_sales['Rolling_Mean_7'] = daily_sales['Sales'].rolling(window=7).mean()
daily_sales.dropna(inplace=True)

# Normalize
scaler = MinMaxScaler()
sales_scaled = scaler.fit_transform(daily_sales)

# Create sequences
def create_sequences(data, seq_length):
    X, y = [], []
    for i in range(len(data) - seq_length):
        X.append(data[i:i+seq_length])
        y.append(data[i+seq_length, 0])  # Sales column
    return np.array(X), np.array(y)

seq_length = 90
X, y = create_sequences(sales_scaled, seq_length)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Build Model
model = Sequential([
    LSTM(150, activation='relu', return_sequences=True, input_shape=(seq_length, X.shape[2])),
    Dropout(0.1),
    LSTM(150, activation='relu'),
    Dropout(0.1),
    Dense(100, activation='relu'),
    Dense(1)
])
optimizer = Adam(learning_rate=0.0005)
model.compile(optimizer=optimizer, loss='mse')

early_stopping = EarlyStopping(monitor='val_loss', patience=20, restore_best_weights=True)

# Train
history = model.fit(X_train, y_train, epochs=300, batch_size=64,
                    validation_split=0.1, callbacks=[early_stopping], verbose=1)

# Predict
lstm_preds = model.predict(X_test)
lstm_preds_full = np.column_stack((lstm_preds, np.zeros((lstm_preds.shape[0], X.shape[2] - 1))))
y_test_full = np.column_stack((y_test.reshape(-1, 1), np.zeros((y_test.shape[0], X.shape[2] - 1))))

lstm_preds_inv = scaler.inverse_transform(lstm_preds_full)[:, 0]
y_test_inv = scaler.inverse_transform(y_test_full)[:, 0]

# Metrics
lstm_rmse = np.sqrt(mean_squared_error(y_test_inv, lstm_preds_inv))
lstm_mae = mean_absolute_error(y_test_inv, lstm_preds_inv)
print(f"LSTM RMSE: {lstm_rmse:.2f} | MAE: {lstm_mae:.2f}")

# Plot
plt.figure(figsize=(12, 6))
plt.plot(y_test_inv, label='Actual')
plt.plot(lstm_preds_inv, label='LSTM Predicted')
plt.title("Actual vs Predicted Sales (LSTM)")
plt.xlabel("Time")
plt.ylabel("Sales")
plt.legend()
plt.show()

# ============================================================
# 6. PROPHET MODEL (Statistical Forecast)
# ============================================================
print("\n📈 Training Prophet Model...")

df_prophet = df[['Date', 'Sales']].groupby('Date').sum().reset_index()
df_prophet.rename(columns={'Date': 'ds', 'Sales': 'y'}, inplace=True)

prophet_model = Prophet()
prophet_model.fit(df_prophet)

future = prophet_model.make_future_dataframe(periods=30)
forecast = prophet_model.predict(future)

# Plot
plt.figure(figsize=(12, 6))
plt.plot(df_prophet['ds'], df_prophet['y'], label='Actual', color='red')
plt.plot(forecast['ds'], forecast['yhat'], label='Prophet Forecast', color='blue')
plt.fill_between(forecast['ds'], forecast['yhat_lower'], forecast['yhat_upper'], color='blue', alpha=0.2)
plt.title("Prophet Forecast vs Actual Sales")
plt.xlabel("Date")
plt.ylabel("Units Sold")
plt.legend()
plt.show()

# Evaluate
actual = df_prophet.set_index('ds').iloc[-30:]
predicted = forecast.set_index('ds').loc[actual.index]['yhat']
prophet_rmse = np.sqrt(mean_squared_error(actual['y'], predicted))
prophet_mae = mean_absolute_error(actual['y'], predicted)
print(f"Prophet RMSE: {prophet_rmse:.2f} | MAE: {prophet_mae:.2f}")

# ============================================================
# 7. LINEAR REGRESSION MODEL (Baseline)
# ============================================================
print("\n⚙️ Training Linear Regression Model...")

df_lr = df.copy()
df_lr = df_lr.drop(columns=['Date'])
x = df_lr.drop(columns=['Demand'])
y = df_lr['Demand']

# Encode categorical columns
le = LabelEncoder()
for col in ['Category', 'Region', 'Weather', 'Promotion']:
    if col in x.columns:
        x[col] = le.fit_transform(x[col])

scaler_lr = StandardScaler()
x_scaled = scaler_lr.fit_transform(x)
x_train, x_test, y_train, y_test = train_test_split(x_scaled, y, test_size=0.2, random_state=42)

lr = LinearRegression()
lr.fit(x_train, y_train)
y_pred = lr.predict(x_test)

# Evaluate
mse = mean_squared_error(y_test, y_pred)
rmse = np.sqrt(mse)
mae = mean_absolute_error(y_test, y_pred)
r2 = r2_score(y_test, y_pred)

print(f"Linear Regression → R²: {r2:.3f}, RMSE: {rmse:.2f}, MAE: {mae:.2f}")

# Plot
plt.figure(figsize=(10, 6))
plt.scatter(range(len(y_test)), y_test, color='blue', label='True')
plt.scatter(range(len(y_pred)), y_pred, color='red', label='Predicted')
plt.title("Linear Regression: True vs Predicted Demand")
plt.xlabel("Sample Index")
plt.ylabel("Demand")
plt.legend()
plt.grid(True)
plt.tight_layout()
plt.show()

# ============================================================
# 8. Comparison Summary
# ============================================================
print("\n📊 Model Performance Summary:")
print(f"LSTM → RMSE: {lstm_rmse:.2f}, MAE: {lstm_mae:.2f}")
print(f"Prophet → RMSE: {prophet_rmse:.2f}, MAE: {prophet_mae:.2f}")
print(f"Linear Regression → RMSE: {rmse:.2f}, MAE: {mae:.2f}, R²: {r2:.2f}")
print("\n✅ Forecasting complete.")
