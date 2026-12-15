from fastapi import APIRouter
import pandas as pd

router = APIRouter()

# Load the dataset once when the API starts.
df = pd.read_csv("datasets/crime_data.csv")
print("Loaded crime dataset columns:", list(df.columns))

# Normalize numeric fields once so API responses are consistent.
df["Latitude"] = pd.to_numeric(df["Latitude"], errors="coerce")
df["Longitude"] = pd.to_numeric(df["Longitude"], errors="coerce")
df["Crime_Severity"] = pd.to_numeric(df["Crime_Severity"], errors="coerce")

# Only send records with usable geographic coordinates to the map.
valid_geo_df = df[
    df["Latitude"].between(-90, 90)
    & df["Longitude"].between(-180, 180)
].copy()

crime_data = []
for index, row in valid_geo_df.iterrows():
    severity = row["Crime_Severity"]
    if pd.isna(severity):
        severity = 5.0

    crime_data.append({
        "id": int(index),
        "lat": float(row["Latitude"]),
        "lng": float(row["Longitude"]),
        "crime": str(row["Crime_Type"]),
        "location": str(row["Location"]),
        "intensity": max(0.0, min(1.0, float(severity) / 10.0)),
    })


@router.get("/crimes")
def get_crimes():
    return crime_data


@router.get("/stats")
def get_stats():
    severity = df["Crime_Severity"]
    return {
        "total_crimes": int(len(df)),
        "high_risk_areas": int((severity > 7).sum()),
        "predicted_hotspots": int((severity > 8).sum()),
    }


@router.get("/analytics")
def get_analytics():
    dates = pd.to_datetime(df["Date"], errors="coerce")
    monthly = (
        df.assign(month_period=dates.dt.to_period("M"))
        .dropna(subset=["month_period"])
        .groupby("month_period")
        .size()
        .sort_index()
    )

    return [
        {
            "month": period.strftime("%b %Y"),
            "crimes": int(count),
        }
        for period, count in monthly.items()
    ]


@router.get("/area-insight/{crime_id}")
def get_area_insight(crime_id: int):
    if crime_id < 0 or crime_id >= len(df):
        return {"message": "Crime record not found"}

    crime_row = df.iloc[crime_id]
    location = crime_row["Location"]
    same_area = df[df["Location"] == location]

    top_crime_values = same_area["Crime_Type"].dropna().mode()
    top_crime = top_crime_values.iloc[0] if not top_crime_values.empty else "Unknown"
    average_severity = same_area["Crime_Severity"].mean()
    if pd.isna(average_severity):
        average_severity = 0.0

    if average_severity > 7:
        risk = "High Risk"
    elif average_severity > 4:
        risk = "Moderate Risk"
    else:
        risk = "Low Risk"

    return {
        "location": str(location),
        "top_crime": str(top_crime),
        "risk_level": risk,
        "average_severity": round(float(average_severity), 2),
    }


@router.get("/search-area/{area_name}")
def search_area(area_name: str):
    matching = df[
        df["Location"].astype(str).str.contains(area_name, case=False, na=False, regex=False)
    ]

    if matching.empty:
        return {"message": "Area not found"}

    top_crime_values = matching["Crime_Type"].dropna().mode()
    top_crime = top_crime_values.iloc[0] if not top_crime_values.empty else "Unknown"
    average_severity = matching["Crime_Severity"].mean()
    if pd.isna(average_severity):
        average_severity = 0.0

    if average_severity > 7:
        risk = "High Risk"
    elif average_severity > 4:
        risk = "Moderate Risk"
    else:
        risk = "Low Risk"

    return {
        "area": area_name,
        "top_crime": str(top_crime),
        "risk_level": risk,
        "average_severity": round(float(average_severity), 2),
        "total_crimes": int(len(matching)),
    }
