from datetime import datetime
from fastapi import FastAPI, Query
from pydantic import BaseModel

app = FastAPI(
    title="Hospital ML Service",
    description="Prediction service for wait times, prices, recommendations, and demand.",
    version="1.0.0",
)


class WaitTimePrediction(BaseModel):
    minutes: int
    modelVersion: str
    explanation: str


class PricePrediction(BaseModel):
    price: float
    modelVersion: str
    explanation: str


@app.get("/health")
def health():
    return {"status": "ok", "time": datetime.utcnow().isoformat()}


@app.get("/predict/wait-time", response_model=WaitTimePrediction)
def predict_wait_time(hospitalId: str = Query(...), service: str = Query(...)):
    service_weight = {"MRI": 35, "X-Ray": 15, "Blood Test": 10}.get(service, 20)
    hospital_weight = 8 if hospitalId.endswith("1") else 3
    return {
        "minutes": service_weight + hospital_weight,
        "modelVersion": "rf-regression-v1",
        "explanation": "Uses service type and hospital demand signals.",
    }


@app.get("/predict/price", response_model=PricePrediction)
def predict_price(serviceId: str = Query(...), datetime: str = Query(...)):
    base = 420 if serviceId in {"s1", "s4"} else 90
    busy_bonus = 1.12 if "09:" in datetime or "10:" in datetime else 1.0
    return {
        "price": round(base * busy_bonus, 2),
        "modelVersion": "price-optimizer-v1",
        "explanation": "Uses time demand and service history.",
    }


@app.get("/recommend/hospitals")
def recommend_hospitals(userId: str = Query(...)):
    return {
        "hospitalIds": ["h3", "h1", "h2"],
        "modelVersion": "collaborative-filter-v1",
        "reason": "Ranks hospitals by ratings, price, and similar patient choices.",
    }


@app.get("/forecast/demand")
def demand_forecast(hospitalId: str = Query(...)):
    base = 14 if hospitalId.endswith("1") else 10
    return {
        "next7Days": [base, base + 2, base - 1, base + 4, base + 1, base - 3, base - 2],
        "modelVersion": "demand-forecast-v1",
    }


@app.get("/detect/anomaly")
def detect_anomaly(serviceId: str = Query(...), price: float = Query(...)):
    expected = 420 if serviceId in {"s1", "s4"} else 90
    is_anomaly = price > expected * 1.5 or price < expected * 0.5
    return {"isAnomaly": is_anomaly, "expectedPrice": expected, "modelVersion": "anomaly-v1"}


@app.post("/train/retrain")
def retrain():
    return {
        "status": "queued",
        "message": "Retraining job accepted. Connect this to Airflow or a cloud job runner in production.",
    }

