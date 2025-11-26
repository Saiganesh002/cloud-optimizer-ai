from datetime import datetime, timedelta, timezone
from .aws_client import get_ec2_client, get_cloudwatch_client

def get_all_instances():
    ec2 = get_ec2_client()
    instances = []
    paginator = ec2.get_paginator("describe_instances")

    for page in paginator.paginate():
        for reservation in page["Reservations"]:
            for inst in reservation["Instances"]:
                instances.append(inst)

    return instances


def get_cpu_average(instance_id, days=14):
    cw = get_cloudwatch_client()
    end = datetime.now(timezone.utc)
    start = end - timedelta(days=days)

    metrics = cw.get_metric_statistics(
        Namespace="AWS/EC2",
        MetricName="CPUUtilization",
        Dimensions=[{"Name": "InstanceId", "Value": instance_id}],
        StartTime=start,
        EndTime=end,
        Period=3600,
        Statistics=["Average"]
    )

    datapoints = metrics.get("Datapoints", [])
    if not datapoints:
        return None

    return round(sum(dp["Average"] for dp in datapoints) / len(datapoints), 2)


def analyze_ec2():
    underutilized = []

    for inst in get_all_instances():
        if inst["State"]["Name"] != "running":
            continue

        instance_id = inst["InstanceId"]
        instance_type = inst["InstanceType"]
        avg_cpu = get_cpu_average(instance_id)

        if avg_cpu is not None and avg_cpu < 10:
            underutilized.append({
                "instance_id": instance_id,
                "instance_type": instance_type,
                "avg_cpu": avg_cpu
            })

    return underutilized
