from fastapi import APIRouter
import pandas as pd

router = APIRouter()

# Load dataset
df = pd.read_csv("datasets/crime_data.csv")
print(df["Location"].unique()[:20])
# Print columns in terminal
print(df.columns)

crime_data = []

for index, row in df.iterrows():

    # Skip rows with missing coordinates
    if pd.isna(row["Latitude"]) or pd.isna(row["Longitude"]):
        continue

    # Handle missing severity
    severity = row["Crime_Severity"]

    if pd.isna(severity):
        severity = 5

    crime_data.append({
        "id": int(index),

        "lat": float(row["Latitude"]),
        "lng": float(row["Longitude"]),

        "crime": str(row["Crime_Type"]),
        "location": str(row["Location"]),
        "intensity": float(severity) / 10
    })

# Crimes API
@router.get("/crimes")
def get_crimes():
    return crime_data


# Stats API
@router.get("/stats")
def get_stats():

    return {
        "total_crimes": len(crime_data),

        "high_risk_areas": len(
            df[df["Crime_Severity"] > 7]
        ),

        "predicted_hotspots": len(
            df[df["Crime_Severity"] > 8]
        )
    }

#Analytics
@router.get("/analytics")
def get_analytics():

    # Convert Date column
    df["Date"] = pd.to_datetime(df["Date"])

    # Extract month names
    df["month"] = df["Date"].dt.strftime("%b")

    # Group crimes by month
    monthly_crimes = (
        df.groupby("month")
        .size()
        .reset_index(name="crimes")
    )

    # Convert to JSON
    analytics_data = monthly_crimes.to_dict(
        orient="records"
    )

    return analytics_data

@router.get("/area-insight/{crime_id}")
def get_area_insight(crime_id: int):

    # Find selected crime row
    crime_row = df.iloc[crime_id]

    location = crime_row["Location"]

    # Get all crimes from same location
    same_area = df[df["Location"] == location]

    # Most common crime
    top_crime = (
        same_area["Crime_Type"]
        .mode()[0]
    )

    # Average severity
    avg_severity = (
        same_area["Crime_Severity"]
        .mean()
    )

    # Risk level
    if avg_severity > 7:
        risk = "High Risk"

    elif avg_severity > 4:
        risk = "Moderate Risk"

    else:
        risk = "Low Risk"

    return {
        "location": location,
        "top_crime": top_crime,
        "risk_level": risk,
        "average_severity": round(avg_severity, 2)
    }

@router.get("/search-area/{area_name}")
def search_area(area_name: str):

    # Find matching areas
    matching = df[
        df["Location"]
        .str.contains(area_name, case=False, na=False)
    ]

    if matching.empty:
        return {
            "message": "Area not found"
        }

    # Most common crime
    top_crime = (
        matching["Crime_Type"]
        .mode()[0]
    )

    # Average severity
    avg_severity = (
        matching["Crime_Severity"]
        .mean()
    )

    # Risk level
    if avg_severity > 7:
        risk = "High Risk"

    elif avg_severity > 4:
        risk = "Moderate Risk"

    else:
        risk = "Low Risk"

    return {
        "area": area_name,
        "top_crime": top_crime,
        "risk_level": risk,
        "average_severity": round(avg_severity, 2),
        "total_crimes": len(matching)
    }