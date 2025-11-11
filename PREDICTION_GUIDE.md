# 🎯 Sales Forecasting Guide

## Overview
The Predictions page offers **3 ways** to forecast sales, from simplest to most advanced.

---

## 📅 Option 1: Smart Date Prediction (Easiest!)

**Perfect for**: Quick predictions for a specific future date

### How to Use:
1. Click on the **date picker**
2. Select any future date (up to 30 days ahead)
3. Click **"Get Prediction"**
4. View the predicted sales for that exact date!

### Example:
- **Today**: November 11, 2024
- **Select Date**: November 18, 2024 (7 days ahead)
- **Result**: Predicted sales for November 18

### What You'll See:
- 💰 Predicted sales amount
- 📊 Full forecast chart showing all days leading up to your date
- 📋 Detailed table with daily breakdown

**No complicated inputs needed!** Just pick a date and go.

---

## 📈 Option 2: Multi-Day Forecast (Most Popular)

**Perfect for**: Planning ahead with multiple days forecast

### How to Use:
1. Choose a **quick option**: 7, 14, or 30 days
   - OR manually enter any number (1-30)
2. Click **"Generate Forecast"**
3. View comprehensive forecast with charts!

### Quick Select Options:
- **7 Days** → Next week's forecast
- **14 Days** → Two-week forecast
- **30 Days** → Full month forecast

### What You'll See:
- 📊 **Beautiful forecast chart** showing trend
- 📈 **Statistics**: Average, Min, Max sales
- 📋 **Detailed table** with:
  - Daily predictions
  - Day-over-day % change
  - Color-coded indicators (green = increase, red = decrease)

### Example Output:
```
Statistics:
Average: $5,234
Min: $4,892
Max: $5,678

Day 1: $5,123 (+2.3%)
Day 2: $5,234 (+2.2%)
Day 3: $5,089 (-2.8%)
...
```

---

## 🔧 Option 3: Advanced Manual Prediction

**Perfect for**: Data scientists, researchers, or advanced users

### How to Use:
This option lets you manually configure all 6 model features:

#### 1. **Day of Week** (Dropdown)
- Select: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday
- Captures weekly patterns (e.g., weekends vs weekdays)

#### 2. **Month** (Dropdown)
- Select: January through December
- Captures seasonal trends

#### 3. **Current Sales** (Number)
- Enter the most recent sales value
- Example: `5000`

#### 4. **Lag 1 - Yesterday's Sales** (Number with Tooltip)
- Enter sales from 1 day ago
- Example: `4800`
- Hover over the field for explanation

#### 5. **Lag 7 - Last Week's Sales** (Number with Tooltip)
- Enter sales from 7 days ago (same weekday)
- Example: `5200`
- Hover over the field for explanation

#### 6. **Rolling Mean - 7-Day Average** (Number with Tooltip)
- Enter average sales over last 7 days
- Example: `5100`
- Calculate: (last 7 days total) / 7
- Hover over the field for explanation

### Features:
- ✅ **Dropdowns** for Day and Month (no need to remember numbers!)
- ℹ️ **Tooltips** on all fields (hover for help)
- 🎯 Pre-filled with default values
- 📊 Instant prediction result

### When to Use:
- Testing specific scenarios
- Research and analysis
- Understanding model behavior
- Custom what-if analysis

---

## 📊 Understanding the Charts

### Forecast Chart Features:
- **Blue Line**: Historical data (if available)
- **Red Line**: Predicted values
- **X-Axis**: Days (1, 2, 3, ... n)
- **Y-Axis**: Sales ($)

### Table Features:
- **Day Column**: Day number (1 = tomorrow)
- **Predicted Sales**: Dollar amount
- **Change Column**: % change from previous day
  - 🟢 Green chip = Sales increasing
  - 🔴 Red chip = Sales decreasing
  - ⚪ Gray chip = No change

---

## 💡 Tips & Best Practices

### For Best Results:

1. **Smart Date Prediction**
   - ✅ Use for quick checks
   - ✅ Great for planning specific events
   - ✅ Shows complete trend up to that date

2. **Multi-Day Forecast**
   - ✅ Use 7 days for weekly planning
   - ✅ Use 14 days for bi-weekly reports
   - ✅ Use 30 days for monthly forecasts
   - ✅ Check the statistics for range planning

3. **Advanced Manual**
   - ✅ Use when you have specific data points
   - ✅ Test different scenarios
   - ✅ Research model sensitivity

### Understanding Predictions:

- **Higher Lag values** → Model expects higher future sales
- **Weekend days** (Sat/Sun) → Often different patterns
- **Seasonal months** → December may show higher sales
- **Rolling average** → Indicates recent trend direction

---

## 🎯 Common Use Cases

### Case 1: "What will sales be next Friday?"
→ Use **Smart Date Prediction**
- Pick next Friday's date
- Get instant result

### Case 2: "I need a 2-week forecast"
→ Use **Multi-Day Forecast**
- Click "14 days" chip
- Click Generate
- Export table for reporting

### Case 3: "What if yesterday's sales were $10k?"
→ Use **Advanced Manual**
- Set Lag_1 to 10000
- Adjust other fields
- See how prediction changes

### Case 4: "Show me the next month's trend"
→ Use **Multi-Day Forecast**
- Click "30 days" chip
- Analyze the chart for trends
- Check min/max for range

---

## ⚠️ Important Notes

### Limitations:
- Maximum forecast: **30 days**
- Smart date must be a **future date**
- Model accuracy decreases for longer forecasts

### Accuracy:
- Model trained on 121,000+ records
- RMSE: 1,008.76
- MAE: 805.45
- Best for short-term forecasts (1-14 days)

### Data Requirements:
- Model requires 6 features
- Based on historical patterns
- Assumes similar conditions continue

---

## 🚀 Quick Start Examples

### Example 1: Simple Prediction
```
Option: Smart Date Prediction
Date: Tomorrow
Result: $5,234.56 (instant!)
```

### Example 2: Weekly Forecast
```
Option: Multi-Day Forecast
Days: 7
Result: Chart + Table with 7 days
Statistics: Avg $5,234, Min $4,892, Max $5,678
```

### Example 3: Custom Scenario
```
Option: Advanced Manual
Day: Friday
Month: November
Sales: 5000
Lag_1: 4800
Lag_7: 5200
Rolling_Mean_7: 5100
Result: $5,145.23
```

---

## 📚 Terminology Quick Reference

| Term | Simple Explanation | Example |
|------|-------------------|---------|
| **Lag_1** | Yesterday's sales | $4,800 |
| **Lag_7** | Sales from last week (same day) | $5,200 |
| **Rolling_Mean_7** | Average of last 7 days | $5,100 |
| **Day of Week** | Monday=0, Sunday=6 | Friday=4 |
| **Multi-Day** | Predict multiple future days | Next 7 days |
| **Forecast Chart** | Visual graph of predictions | Line chart |

---

## ❓ FAQ

**Q: Which option should I use?**
A: For most users, **Smart Date Prediction** or **Multi-Day Forecast** are best. Use Advanced only if you need custom control.

**Q: Why is there a chart and a table?**
A: Chart = Visual trend, Table = Exact numbers. Use both for complete analysis.

**Q: Can I predict more than 30 days?**
A: No, model accuracy degrades beyond 30 days.

**Q: What if I select yesterday's date?**
A: You'll get an error. Smart prediction only works for future dates.

**Q: How do I know if my prediction is reliable?**
A: Check the day-over-day changes. Large swings (>20%) may indicate lower reliability.

**Q: Can I export the results?**
A: You can copy the table data or take a screenshot of the chart.

---

## 🎉 Ready to Start!

Navigate to the **Predictions** page and try:
1. Pick tomorrow's date → Smart prediction
2. Click "7 days" → Multi-day forecast  
3. Explore advanced options when ready!

**Happy forecasting!** 🚀
