from .aws_client import get_ec2_client

def analyze_ebs():
    ec2 = get_ec2_client()
    volumes = ec2.describe_volumes()["Volumes"]

    unused_volumes = []

    for vol in volumes:
        attachments = vol.get("Attachments", [])
        if len(attachments) == 0:  # Not attached to any instance
            unused_volumes.append({
                "volume_id": vol["VolumeId"],
                "size_gb": vol["Size"],
                "type": vol["VolumeType"]
            })

    return unused_volumes
