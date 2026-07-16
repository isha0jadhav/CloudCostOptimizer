from aws import cloudwatch
from datetime import datetime, timedelta, timezone

# Approximate monthly pricing (Demo Values)
INSTANCE_COST = {
    "t2.micro": 8.5,
    "t3.micro": 7.6,
    "t3.small": 15,
    "t3.medium": 30,
    "t3.large": 60,
    "t3.xlarge": 120
}


def get_cpu_utilization(instance_id):

    end = datetime.now(timezone.utc)
    start = end - timedelta(days=1)

    response = cloudwatch.get_metric_statistics(
        Namespace="AWS/EC2",
        MetricName="CPUUtilization",
        Dimensions=[
            {
                "Name": "InstanceId",
                "Value": instance_id
            }
        ],
        StartTime=start,
        EndTime=end,
        Period=3600,
        Statistics=["Average"]
    )

    datapoints = response["Datapoints"]

    if len(datapoints) == 0:
        return 0

    average = sum(point["Average"] for point in datapoints) / len(datapoints)

    return round(average, 2)


def estimate_cost(instance_type):

    return INSTANCE_COST.get(instance_type, 20)


def recommendation(cpu, state, instance_name):

    # Already stopped
    if state != "running":
        return "STOPPED"

    # Protect important servers
    protected_keywords = [
        "main",
        "prod",
        "production",
        "backend",
        "api"
    ]

    instance_name = instance_name.lower()

    for keyword in protected_keywords:
        if keyword in instance_name:
            return "HEALTHY"

    # Decision Logic
    if cpu < 1:
        return "STOP INSTANCE"

    elif cpu < 15:
        return "DOWNSIZE"

    else:
        return "HEALTHY"


def calculate_health_score(total, idle):

    if total == 0:
        return 100

    healthy = total - idle

    return round((healthy / total) * 100)