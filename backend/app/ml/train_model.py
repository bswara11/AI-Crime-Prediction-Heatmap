import pandas as pd

from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error

import joblib

# Load dataset
df = pd.read_csv("datasets/crime_data.csv")

print(df["Traffic_Congestion_Level"].unique())

# Features for prediction
features = [
    "Traffic_Congestion_Level",
    "Nearby_CCTV_Cameras",
    "Public_Complaints",
    "Num_Police_Stations_Nearby",
]



# Remove missing rows
df = df.dropna(subset=[
    "Traffic_Congestion_Level",
    "Nearby_CCTV_Cameras",
    "Public_Complaints",
    "Num_Police_Stations_Nearby",
    "Crime_Severity"
])

# Input features
X = df[features]

# Output target
y = df["Crime_Severity"]

# Split data
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

# Train model
model = RandomForestRegressor()

model.fit(X_train, y_train)

# Test predictions
predictions = model.predict(X_test)

# Accuracy check
error = mean_absolute_error(y_test, predictions)

print("Model Error:", error)

# Save trained model
joblib.dump(model, "app/ml/crime_model.pkl")

print("Model trained successfully!")