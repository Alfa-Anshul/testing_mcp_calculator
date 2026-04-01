from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional

app = FastAPI(title="Calculator API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class CalcInput(BaseModel):
    a: float
    b: float

class CalcResult(BaseModel):
    result: Optional[float] = None
    error: Optional[str] = None

@app.post("/add", response_model=CalcResult)
def add(data: CalcInput):
    return CalcResult(result=data.a + data.b)

@app.post("/subtract", response_model=CalcResult)
def subtract(data: CalcInput):
    return CalcResult(result=data.a - data.b)

@app.post("/multiply", response_model=CalcResult)
def multiply(data: CalcInput):
    return CalcResult(result=data.a * data.b)

@app.post("/divide", response_model=CalcResult)
def divide(data: CalcInput):
    if data.b == 0:
        return CalcResult(error="Division by zero is undefined")
    return CalcResult(result=data.a / data.b)

@app.get("/health")
def health():
    return {"status": "ok"}
