from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.ec2_analyzer import analyze_ec2
from backend.ebs_analyzer import analyze_ebs
from backend.ai_engine import generate_ai_summary
from backend.cost_calculator import estimate_ec2_savings, estimate_ebs_savings

app = FastAPI(title="Cloud AI Optimizer API")

# 🚨 Required so frontend can call backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allow React/Next.js to connect
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health():
    return {"status": "ok"}

@app.get("/analyze")
def analyze():
    ec2 = analyze_ec2()
    ebs = analyze_ebs()

    total_savings = 0

    for inst in ec2:
        cost = estimate_ec2_savings(inst["instance_type"])
        if isinstance(cost, (int, float)):
            total_savings += cost

    for vol in ebs:
        total_savings += estimate_ebs_savings(vol["size_gb"])

    return {
        "total_savings": total_savings,
        "findings": {
            "ec2": ec2,
            "ebs": ebs
        }
    }

@app.get("/report")
def report():
    findings = {
        "ec2": analyze_ec2(),
        "ebs": analyze_ebs()
    }
    return {"report": generate_ai_summary(findings)}
