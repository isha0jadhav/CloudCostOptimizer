# ☁️ Cloud Cost Optimizer

A full-stack AWS Cloud Cost Optimizer that monitors Amazon EC2 instances, estimates monthly infrastructure costs, identifies idle resources, and allows users to start, stop, and reboot EC2 instances directly from a web dashboard.

---

## 🚀 Features

- 📊 Real-time EC2 instance monitoring
- 💰 Estimated monthly infrastructure cost
- 📉 Potential cost savings calculation
- ❤️ Cloud health score
- 🔍 Search EC2 instances by name
- ▶️ Start EC2 instances
- ⏹️ Stop EC2 instances
- 🔄 Reboot EC2 instances
- 💡 Instance optimization recommendations
- 🌐 Fully deployed on AWS EC2 using Nginx

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- Axios
- CSS

### Backend
- Python
- Flask
- boto3
- Flask-CORS

### Cloud Services
- Amazon EC2
- IAM Role
- Security Groups
- Nginx
- Ubuntu Linux

---

## 📂 Project Structure

```
CloudCostOptimizer/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── app.py
│   ├── aws.py
│   ├── optimizer.py
│   ├── scheduler.py
│   ├── requirements.txt
│   └── .env
│
└── README.md
```

---

## 🏗️ Architecture

```
                User
                  │
                  ▼
        React Frontend (Vite)
                  │
                  ▼
           Nginx Web Server
                  │
                  ▼
         Python Flask Backend
                  │
                  ▼
             AWS boto3 SDK
                  │
                  ▼
          Amazon EC2 Services
```

---

## ⚙️ AWS Services Used

| Service | Purpose |
|----------|---------|
| Amazon EC2 | Hosts the application and manages cloud instances |
| IAM | Secure authentication for AWS API access |
| Security Groups | Controls inbound and outbound traffic |
| Nginx | Serves the React frontend |
| boto3 | Python SDK for interacting with AWS services |

---

## 📈 Dashboard Metrics

- Total Instances
- Running Instances
- Stopped Instances
- Idle Instances
- Healthy Instances
- Estimated Monthly Cost
- Potential Savings
- Health Score

---

## 🔧 Instance Management

The application allows users to:

- Start an EC2 instance
- Stop an EC2 instance
- Reboot an EC2 instance

using AWS boto3 APIs.

---

## 🚀 Deployment

### Frontend
- Built using Vite
- Hosted on an Ubuntu EC2 instance
- Served with Nginx

### Backend
- Flask application
- Hosted on the same EC2 instance
- Connected to AWS using boto3

---

## 📸 Screenshots

### Dashboard

_Add dashboard screenshot here_

### Instance Table

_Add EC2 instance table screenshot here_

### AWS EC2 Console

_Add EC2 console screenshot here_

---

## ▶️ Installation

### Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/CloudCostOptimizer.git
cd CloudCostOptimizer
```

### Backend

```bash
cd backend

python -m venv venv

source venv/bin/activate
# Windows
venv\Scripts\activate

pip install -r requirements.txt

python app.py
```

### Frontend

```bash
cd frontend

npm install

npm run dev
```

---

## 📌 Future Enhancements

- CloudWatch monitoring integration
- AWS Cost Explorer integration
- Email alerts for idle resources
- Auto-stop scheduling
- Multi-account AWS support
- User authentication
- Historical cost analytics
- Charts and graphs

---

## 👩‍💻 Author

**Isha Jadhav**

B.Tech Computer Engineering Student

Interested in Cloud Computing, Python Development, and AWS.

---