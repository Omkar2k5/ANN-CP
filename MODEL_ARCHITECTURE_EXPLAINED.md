# 🧠 LSTM Model Architecture Explanation

## Overview: Your Model in ANN Context

Your model is a **Multi-Layer Perceptron (MLP) with LSTM layers** - a hybrid deep learning architecture combining:
- **Recurrent Neural Network (RNN)** components (LSTM layers)
- **Feedforward Neural Network** components (Dense layers)

---

## 📊 Model Architecture Breakdown

### Your Complete Model Structure:

```
Input Layer (90 timesteps × 6 features)
    ↓
LSTM Layer 1 (150 units) + tanh/sigmoid activation
    ↓
Dropout Layer 1 (10% dropout)
    ↓
LSTM Layer 2 (150 units) + tanh/sigmoid activation
    ↓
Dropout Layer 2 (10% dropout)
    ↓
Dense Layer 1 (100 units) + ReLU activation
    ↓
Output Layer (1 unit) + Linear activation
```

**Total Parameters**: 552,301 (all trainable)

---

## 🎯 Single-Layer vs Multi-Layer Perceptron

### ❌ Single-Layer Perceptron (SLP)
- Only 1 layer between input and output
- Cannot learn complex patterns
- Limited to linear separability

**Example:**
```
Input → Single Dense Layer → Output
```

### ✅ Multi-Layer Perceptron (MLP) - **YOUR MODEL**
- Multiple layers between input and output
- Can learn non-linear, complex patterns
- Your model has **6 layers total**

**Your Model:**
```
Input → LSTM1 → Dropout1 → LSTM2 → Dropout2 → Dense → Output
```

---

## 🔢 Layer-by-Layer Breakdown

### **Layer 1: LSTM (Long Short-Term Memory) - 150 Units**

**Type**: Recurrent Neural Network Layer

**What it does:**
- Processes sequential data (time series)
- Remembers patterns over 90 timesteps
- Has memory cells to retain long-term dependencies

**Activation Functions:**
- **tanh** (Hyperbolic Tangent): For cell state updates
  - Range: [-1, 1]
  - Used for main data flow
- **sigmoid** (σ): For gates (forget, input, output)
  - Range: [0, 1]
  - Acts like "switches" to control information flow

**Internal Structure:**
- Forget Gate: Decides what to forget from memory
- Input Gate: Decides what new information to add
- Cell State: Long-term memory
- Output Gate: Decides what to output

**Parameters**: ~137,000 (calculated from 150 units with 6 features)

---

### **Layer 2: Dropout - 10%**

**Type**: Regularization Layer (not a perceptron)

**What it does:**
- Randomly drops 10% of neurons during training
- Prevents overfitting
- Forces network to learn robust features

**Activation**: None (it's a regularization technique)

---

### **Layer 3: LSTM - 150 Units**

**Type**: Second Recurrent Layer

**What it does:**
- Further processes the sequential patterns
- Learns higher-level temporal features
- Does NOT return sequences (outputs final state only)

**Activation Functions:**
- Same as Layer 1: tanh + sigmoid

**Why 2 LSTM layers?**
- First LSTM: Learns basic temporal patterns
- Second LSTM: Learns complex combinations of patterns
- Creates a **"Deep" LSTM network**

**Parameters**: ~137,000

---

### **Layer 4: Dropout - 10%**

Same as Layer 2 - regularization for the second LSTM

---

### **Layer 5: Dense (Fully Connected) - 100 Units**

**Type**: Traditional Feedforward Layer (Standard ANN)

**What it does:**
- Combines features from LSTM layers
- Learns non-linear relationships
- This is the "perception" part of Multi-Layer Perceptron

**Activation Function: ReLU (Rectified Linear Unit)**
```
ReLU(x) = max(0, x)
```
- **Range**: [0, ∞)
- **Advantages**:
  - Fast computation
  - Solves vanishing gradient problem
  - Introduces non-linearity
- **Why ReLU here?**
  - After LSTM processing, we need non-linear transformation
  - ReLU helps learn complex patterns for final prediction

**Parameters**: 15,100 (150 inputs × 100 units + 100 bias)

---

### **Layer 6: Output Dense Layer - 1 Unit**

**Type**: Output Layer

**What it does:**
- Produces final sales prediction
- Single neuron for regression task

**Activation Function: Linear**
```
Linear(x) = x
```
- **Range**: (-∞, ∞)
- **Why Linear?**
  - Regression problem (predicting continuous values)
  - We want to predict actual sales numbers (can be any value)
  - No need to bound the output

**Parameters**: 101 (100 inputs × 1 unit + 1 bias)

---

## 🎨 Activation Functions Summary

### 1. **tanh (Hyperbolic Tangent)**
- **Used in**: LSTM cells
- **Formula**: `tanh(x) = (e^x - e^-x) / (e^x + e^-x)`
- **Range**: [-1, 1]
- **Purpose**: Main data transformation in LSTM
- **Graph**: S-shaped curve centered at 0

### 2. **sigmoid (Logistic)**
- **Used in**: LSTM gates
- **Formula**: `σ(x) = 1 / (1 + e^-x)`
- **Range**: [0, 1]
- **Purpose**: Acts as "gate switches" (0 = close, 1 = open)
- **Graph**: S-shaped curve from 0 to 1

### 3. **ReLU (Rectified Linear Unit)**
- **Used in**: Dense layer
- **Formula**: `ReLU(x) = max(0, x)`
- **Range**: [0, ∞)
- **Purpose**: Non-linear transformation, prevents vanishing gradients
- **Graph**: Flat at 0, then linear slope

### 4. **Linear (Identity)**
- **Used in**: Output layer
- **Formula**: `f(x) = x`
- **Range**: (-∞, ∞)
- **Purpose**: Output actual predicted values without bounds

---

## 🔄 How Your Model Works (Forward Pass)

### Step-by-Step Prediction Flow:

1. **Input**: 90 days of historical data (6 features each day)
   ```
   [Day1: [Sales, DayOfWeek, Month, Lag1, Lag7, Rolling], 
    Day2: [...],
    ...
    Day90: [...]]
   ```

2. **LSTM Layer 1**: 
   - Processes each day sequentially
   - Maintains memory of past 90 days
   - Uses tanh for transformations, sigmoid for gates
   - Outputs 150-dimensional vector for each timestep
   
3. **Dropout 1**: 
   - Randomly drops 10% of neurons (training only)
   
4. **LSTM Layer 2**:
   - Takes 150-dimensional sequences from LSTM1
   - Further refines temporal patterns
   - Outputs single 150-dimensional vector (final state)
   
5. **Dropout 2**:
   - Another 10% dropout for regularization
   
6. **Dense Layer**:
   - Takes 150 features from LSTM2
   - Applies weights and ReLU activation
   - Outputs 100 features
   - Formula: `ReLU(W × input + b)`
   
7. **Output Layer**:
   - Takes 100 features
   - Produces single prediction
   - Linear activation = raw value
   - Formula: `output = W × input + b`

**Final Output**: Predicted sales for next day (e.g., 5,234.56 units)

---

## 🧮 Why Multi-Layer Perceptron?

### Your Model is MLP Because:

1. **Multiple Hidden Layers** ✅
   - LSTM1 → LSTM2 → Dense
   - 3 processing layers between input and output

2. **Non-Linear Activations** ✅
   - tanh, sigmoid, ReLU
   - Can learn complex, non-linear patterns

3. **Feedforward Components** ✅
   - Dense layer uses traditional MLP structure
   - Weighted sums + activation functions

4. **Deep Architecture** ✅
   - 6 total layers
   - Capable of learning hierarchical features

---

## 📈 Comparison: SLP vs Your MLP

| Aspect | Single-Layer Perceptron | Your Multi-Layer LSTM |
|--------|------------------------|----------------------|
| **Layers** | 1 (Input → Output) | 6 (Input → LSTM → LSTM → Dense → Output) |
| **Complexity** | Linear only | Highly non-linear |
| **Temporal Learning** | No | Yes (LSTM memory) |
| **Pattern Recognition** | Simple patterns | Complex temporal patterns |
| **Parameters** | Few (< 1000) | 552,301 |
| **Use Case** | Binary classification | Time series forecasting |
| **Activation** | Step function | tanh, sigmoid, ReLU, linear |

---

## 🎓 Key Concepts Explained

### **Perceptron**
- Basic unit of neural network
- Input × Weights + Bias → Activation Function → Output
- Your model has 552,301 perceptrons (parameters)!

### **Multi-Layer**
- Stacking multiple layers
- Each layer learns different abstractions:
  - Layer 1 (LSTM1): Basic temporal patterns
  - Layer 2 (LSTM2): Complex temporal combinations
  - Layer 3 (Dense): Non-linear feature combinations
  - Layer 4 (Output): Final prediction

### **Deep Learning**
- Your model is "deep" (6 layers)
- Learns hierarchical representations
- Early layers: Simple features
- Later layers: Complex combinations

---

## 🔍 Why These Activation Functions?

### **tanh in LSTM**
```python
# Example: tanh transforms values to [-1, 1]
tanh(0) = 0
tanh(2) = 0.96
tanh(-2) = -0.96
```
- **Purpose**: Normalizes cell state updates
- **Benefit**: Centers data around 0, helps with gradient flow

### **sigmoid in LSTM Gates**
```python
# Example: sigmoid outputs probability-like values
sigmoid(0) = 0.5  # Neutral
sigmoid(5) = 0.99 # Open gate
sigmoid(-5) = 0.01 # Close gate
```
- **Purpose**: Controls information flow (0-100%)
- **Benefit**: Acts as learnable switches

### **ReLU in Dense Layer**
```python
# Example: ReLU removes negative values
ReLU(-2) = 0
ReLU(0) = 0
ReLU(5) = 5
```
- **Purpose**: Introduces non-linearity, prevents vanishing gradients
- **Benefit**: Fast, effective for deep networks

### **Linear in Output**
```python
# Example: Linear passes values unchanged
Linear(5234.56) = 5234.56
Linear(-100) = -100
```
- **Purpose**: Allows any real number as output
- **Benefit**: Perfect for regression (predicting sales)

---

## 📊 Visual Summary

```
┌─────────────────────────────────────────────────┐
│         INPUT: 90 × 6 Feature Matrix            │
│      (90 days, 6 features per day)              │
└─────────────────┬───────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────┐
│  LSTM Layer 1: 150 units                        │
│  Activation: tanh (data), sigmoid (gates)       │
│  Learns: Basic temporal patterns                │
└─────────────────┬───────────────────────────────┘
                  │ (Dropout 10%)
                  ▼
┌─────────────────────────────────────────────────┐
│  LSTM Layer 2: 150 units                        │
│  Activation: tanh (data), sigmoid (gates)       │
│  Learns: Complex temporal patterns              │
└─────────────────┬───────────────────────────────┘
                  │ (Dropout 10%)
                  ▼
┌─────────────────────────────────────────────────┐
│  Dense Layer: 100 units                         │
│  Activation: ReLU                               │
│  Learns: Non-linear feature combinations        │
└─────────────────┬───────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────┐
│  Output Layer: 1 unit                           │
│  Activation: Linear                             │
│  Produces: Sales prediction (e.g., 5234.56)     │
└─────────────────────────────────────────────────┘
```

---

## ✅ Summary

**Your Model is:**
- ✅ **Multi-Layer Perceptron (MLP)** - 6 layers deep
- ✅ **Deep Learning Model** - 552,301 parameters
- ✅ **Hybrid Architecture** - Combines LSTM (RNN) + Dense (Feedforward)
- ✅ **Multiple Activations** - tanh, sigmoid, ReLU, linear

**NOT:**
- ❌ Single-Layer Perceptron
- ❌ Shallow network
- ❌ Pure feedforward network

**Activation Functions Used:**
1. **tanh** - LSTM cell transformations
2. **sigmoid** - LSTM gate controls
3. **ReLU** - Dense layer non-linearity
4. **Linear** - Output layer regression

This architecture allows your model to:
- Learn temporal patterns (LSTM)
- Handle sequential data (90 timesteps)
- Make non-linear predictions (multiple layers + activations)
- Predict continuous values (regression output)

Perfect for time series forecasting! 🎯
