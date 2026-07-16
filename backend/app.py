from flask import Flask, jsonify
from flask_cors import CORS

from aws import (
    ec2,
    stop_instance,
    start_instance,
    reboot_instance
)
from optimizer import (
    get_cpu_utilization,
    estimate_cost,
    recommendation,
    calculate_health_score
)

app = Flask(__name__)
CORS(app)


@app.route("/")
def home():
    return jsonify({
        "message": "Cloud Cost Optimizer API Running"
    })


@app.route("/api/instances")
def instances():

    response = ec2.describe_instances()

    data = []

    for reservation in response["Reservations"]:

        for instance in reservation["Instances"]:

            instance_id = instance["InstanceId"]
            instance_type = instance["InstanceType"]
            state = instance["State"]["Name"]

            cpu = get_cpu_utilization(instance_id)

            # Instance Name
            instance_name = "N/A"

            for tag in instance.get("Tags", []):
                if tag["Key"] == "Name":
                    instance_name = tag["Value"]
                    break

            rec = recommendation(
                cpu,
                state,
                instance_name
            )

            data.append({

                "InstanceId": instance_id,
                "InstanceName": instance_name,
                "State": state,
                "Type": instance_type,
                "LaunchTime": str(instance["LaunchTime"]),
                "CPU": cpu,
                "EstimatedMonthlyCost": estimate_cost(instance_type),
                "Recommendation": rec

            })

    return jsonify(data)


@app.route("/api/dashboard")
def dashboard():

    response = ec2.describe_instances()

    total = 0
    running = 0
    stopped = 0
    idle = 0
    healthy = 0

    total_cost = 0
    savings = 0

    for reservation in response["Reservations"]:

        for instance in reservation["Instances"]:

            total += 1

            state = instance["State"]["Name"]
            instance_type = instance["InstanceType"]

            if state == "running":
                running += 1
            else:
                stopped += 1

            cpu = get_cpu_utilization(instance["InstanceId"])

            cost = estimate_cost(instance_type)

            total_cost += cost

            # Instance Name
            instance_name = "N/A"

            for tag in instance.get("Tags", []):
                if tag["Key"] == "Name":
                    instance_name = tag["Value"]
                    break

            rec = recommendation(
                cpu,
                state,
                instance_name
            )

            if rec == "STOP INSTANCE":
                idle += 1
                savings += cost

            elif rec == "HEALTHY":
                healthy += 1

    health = calculate_health_score(total, idle)

    return jsonify({

        "TotalInstances": total,
        "RunningInstances": running,
        "StoppedInstances": stopped,
        "IdleInstances": idle,
        "HealthyInstances": healthy,
        "EstimatedMonthlyCost": round(total_cost, 2),
        "PotentialSavings": round(savings, 2),
        "HealthScore": health

    })


@app.route("/api/recommendations")
def recommendations():

    response = ec2.describe_instances()

    recommendations = []

    for reservation in response["Reservations"]:

        for instance in reservation["Instances"]:

            instance_id = instance["InstanceId"]
            instance_type = instance["InstanceType"]
            state = instance["State"]["Name"]

            cpu = get_cpu_utilization(instance_id)

            cost = estimate_cost(instance_type)

            # Instance Name
            instance_name = "N/A"

            for tag in instance.get("Tags", []):
                if tag["Key"] == "Name":
                    instance_name = tag["Value"]
                    break

            rec = recommendation(
                cpu,
                state,
                instance_name
            )

            if rec != "HEALTHY":

                recommendations.append({

                    "InstanceId": instance_id,
                    "InstanceName": instance_name,
                    "Type": instance_type,
                    "CPU": cpu,
                    "Recommendation": rec,
                    "PotentialSavings": cost

                })

    return jsonify(recommendations)

@app.route("/api/stop-instance/<instance_id>", methods=["POST"])
def stop_ec2(instance_id):

    try:

        stop_instance(instance_id)

        return jsonify({

            "success": True,
            "message": f"{instance_id} is stopping."

        })

    except Exception as e:

        return jsonify({

            "success": False,
            "message": str(e)

        }), 500
    
@app.route("/api/start-instance/<instance_id>", methods=["POST"])
def start_ec2(instance_id):

    try:

        start_instance(instance_id)

        return jsonify({

            "success": True,
            "message": f"{instance_id} is starting."

        })

    except Exception as e:

        return jsonify({

            "success": False,
            "message": str(e)

        }), 500
    
@app.route("/api/reboot-instance/<instance_id>", methods=["POST"])
def reboot_ec2(instance_id):

    try:

        reboot_instance(instance_id)

        return jsonify({

            "success": True,
            "message": f"{instance_id} is rebooting."

        })

    except Exception as e:

        return jsonify({

            "success": False,
            "message": str(e)

        }), 500
    



if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=False)