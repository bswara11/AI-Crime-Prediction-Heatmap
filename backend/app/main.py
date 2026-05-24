from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.crime_routes import router as crime_router
from app.routes.prediction_routes import router as prediction_router
from app.routes.auth_routes import router as auth_router
app = FastAPI()

app.include_router(crime_router)
app.include_router(prediction_router)
app.include_router(auth_router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "Crime Prediction API Running"}