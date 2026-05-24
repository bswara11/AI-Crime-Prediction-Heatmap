from fastapi import APIRouter
from pydantic import BaseModel
import joblib

router = APIRouter()

# Load trained model
model = joblib.load("app/ml/crime_model.pkl")


# Input schema
class PredictionInput(BaseModel):

    Traffic_Congestion_Level: float
    Nearby_CCTV_Cameras: float
    Public_Complaints: float
    Num_Police_Stations_Nearby: float


# Prediction API
@router.post("/predict")

def predict_crime(data: PredictionInput):

    features = [[
        data.Traffic_Congestion_Level,
        data.Nearby_CCTV_Cameras,
        data.Public_Complaints,
        data.Num_Police_Stations_Nearby
    ]]

    prediction = model.predict(features)

    return {
        "predicted_crime_severity": round(
            float(prediction[0]),
            2
        )
    }