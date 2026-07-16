import boto3
import os
from dotenv import load_dotenv

load_dotenv()

REGION = os.getenv("AWS_REGION")

session = boto3.Session(region_name=REGION)

ec2 = session.client("ec2")

cloudwatch = session.client("cloudwatch")


def stop_instance(instance_id):

    ec2.stop_instances(
        InstanceIds=[instance_id]
    )

    return True


def start_instance(instance_id):

    ec2.start_instances(
        InstanceIds=[instance_id]
    )

    return True


def reboot_instance(instance_id):

    ec2.reboot_instances(
        InstanceIds=[instance_id]
    )

    return True