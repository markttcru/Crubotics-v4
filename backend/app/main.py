from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict
import os

app = FastAPI(title="Crubotics - Gov Edition API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ----- Schemas -----
class YouthProject(BaseModel):
    id: Optional[str] = None
    name: str
    owner_name: str
    district: str
    crop: str
    hectare: float
    status: str = "draft"
    mentor: Optional[str] = None
    stipend_currency: str = "TTD"
    stipend_amount: float = 0.0

class PaymentInstruction(BaseModel):
    project_id: str
    method: str  # CRU|USDT|WIPAY|BANK
    amount: float
    currency: str = "TTD"
    reference: Optional[str] = None

class ExportBatch(BaseModel):
    batch_id: str
    product: str
    quantity_kg: float
    destination_country: str
    certifications: List[str] = []
    permit_ids: List[str] = []

# ----- In-memory stores (replace with DB) -----
YOUTH_PROJECTS: Dict[str, YouthProject] = {}
EXPORT_BATCHES: Dict[str, ExportBatch] = {}

# ----- Youth Projects -----
@app.get("/gov/youth/projects", response_model=List[YouthProject])
def list_youth_projects():
    return list(YOUTH_PROJECTS.values())

@app.post("/gov/youth/projects", response_model=YouthProject)
def create_youth_project(p: YouthProject):
    p.id = p.id or f"YP-{len(YOUTH_PROJECTS)+1:05d}"
    YOUTH_PROJECTS[p.id] = p
    return p

@app.patch("/gov/youth/projects/{project_id}", response_model=YouthProject)
def update_youth_project(project_id: str, p: YouthProject):
    if project_id not in YOUTH_PROJECTS:
        raise HTTPException(404, "Project not found")
    cur = YOUTH_PROJECTS[project_id]
    data = p.dict(exclude_unset=True)
    for k,v in data.items():
        setattr(cur, k, v)
    YOUTH_PROJECTS[project_id] = cur
    return cur

# ----- Payments (stubs) -----
@app.post("/gov/payments/stipend")
def stipend_payment(instr: PaymentInstruction):
    # Placeholder integration hooks:
    # - CRU/USDT via wallet or merchant adaptor
    # - WiPay/Bank via provider webhooks
    return {"ok": True, "message": "Payment instruction queued", "data": instr.dict()}

# ----- Export Compliance -----
@app.get("/gov/export/batches", response_model=List[ExportBatch])
def list_batches():
    return list(EXPORT_BATCHES.values())

@app.post("/gov/export/batches", response_model=ExportBatch)
def create_batch(b: ExportBatch):
    EXPORT_BATCHES[b.batch_id] = b
    return b

# ----- Integrations / Webhooks (stubs) -----
@app.post("/integrations/ministries/webhook")
def ministry_webhook(payload: dict):
    # Record payload for analytics/audit. Extend to auth-signature validation.
    return {"ok": True, "received": payload}

# ----- IoT / Fleet hooks (stubs) -----
@app.post("/iot/fleet/telemetry")
def fleet_telemetry(payload: dict):
    # Extend: push to MQTT/Kafka, persist in DB, run anomaly detection
    return {"ok": True}

@app.post("/iot/fleet/command")
def fleet_command(payload: dict):
    # Extend: authorize + publish command to MQTT topic for robot/edge device
    return {"ok": True, "queued": payload}

from .routers import auth as auth_router
from .database import Base, engine
Base.metadata.create_all(bind=engine)
app.include_router(auth_router.router)
