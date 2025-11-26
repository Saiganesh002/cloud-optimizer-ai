import subprocess
import json

def generate_ai_summary(data):
    # If no findings, return deterministic response (no AI needed)
    if not data.get("ec2") or len(data.get("ec2", [])) == 0:
        return "No optimization required. No underutilized AWS resources detected."

    prompt = f"""
You are an AWS Cloud Optimization assistant.

Respond ONLY based on the data below.

DATA:
{json.dumps(data, indent=2)}

Return the response in this exact format:

Summary:
<One short sentence>

Details:
- <One bullet point per finding>

Recommendations:
- <Single actionable suggestion>

Estimated Savings:
- "Savings possible, requires cost lookup"
"""

    result = subprocess.run(
        ["ollama", "run", "phi"],
        input=prompt,
        text=True,
        capture_output=True,
        encoding="utf-8",
        errors="ignore"
    )

    return result.stdout.strip() or "AI summary unavailable."
