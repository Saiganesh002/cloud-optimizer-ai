import os
import boto3
from dotenv import load_dotenv

load_dotenv()

def create_session():
    """Create AWS session using .env credentials"""
    return boto3.Session(
        aws_access_key_id=os.getenv("AWS_ACCESS_KEY_ID"),
        aws_secret_access_key=os.getenv("AWS_SECRET_ACCESS_KEY"),
        region_name=os.getenv("AWS_DEFAULT_REGION", "ap-south-1")
    )

def get_ec2_client():
    """Return EC2 client"""
    return create_session().client("ec2")

def get_cloudwatch_client():
    """Return CloudWatch client"""
    return create_session().client("cloudwatch")
