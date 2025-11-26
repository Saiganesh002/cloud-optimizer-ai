# Simple pricing table (monthly estimated average)
INSTANCE_COST = {
    "t2.micro": 8,
    "t2.small": 16,
    "t3.micro": 7,
    "t3.small": 14,
    "t3.medium": 28,
    "t2.large": 70,
}

EBS_COST_PER_GB = 0.10  # $0.10 per GB (gp2 baseline)

def estimate_ec2_savings(instance_type):
    return INSTANCE_COST.get(instance_type, "Unknown")

def estimate_ebs_savings(size_gb):
    return round(size_gb * EBS_COST_PER_GB, 2)
