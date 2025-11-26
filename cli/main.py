import argparse
import json

from backend.ec2_analyzer import analyze_ec2
from backend.ebs_analyzer import analyze_ebs
from backend.ai_engine import generate_ai_summary
from backend.cost_calculator import estimate_ec2_savings, estimate_ebs_savings

def main():
    # CLI argument support
    parser = argparse.ArgumentParser(description="Cloud AI Optimizer")
    parser.add_argument("--json", action="store_true", help="Output findings in JSON format")
    parser.add_argument("--summary", action="store_true", help="Show only summary (no details)")
    args = parser.parse_args()

    print("\n🔍 Analyzing AWS resources...\n")
    
    ec2_results = analyze_ec2()
    ebs_results = analyze_ebs()

    findings = {
        "ec2": ec2_results,
        "ebs": ebs_results
    }

    # Calculate savings
    total_savings = 0
    for instance in ec2_results:
        cost = estimate_ec2_savings(instance["instance_type"])
        if isinstance(cost, (int, float)):
            total_savings += cost

    for volume in ebs_results:
        total_savings += estimate_ebs_savings(volume["size_gb"])

    # Handle JSON mode
    if args.json:
        print(json.dumps({
            "total_savings": total_savings,
            "findings": findings
        }, indent=2))
        return
    
    # Handle SUMMARY mode
    if args.summary:
        print(f"Estimated Monthly Savings: ${total_savings}")
        print(f"Resources Needing Optimization: {len(ec2_results) + len(ebs_results)}")
        return

    # Default: full report
    print(f"📊 Estimated Monthly Savings: ${total_savings}")
    print("📊 Findings:", findings)

    print("\n🤖 Generating AI insights...\n")
    ai_output = generate_ai_summary(findings)

    print("\n====== 🔥 AI CLOUD OPTIMIZATION REPORT 🔥 ======\n")
    print(ai_output)


if __name__ == "__main__":
    main()
