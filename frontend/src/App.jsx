import { useEffect, useState } from "react";
import api from "./services/api";

import DashboardCards from "./components/DashboardCards";
import CostChart from "./components/CostChart";
import InstanceChart from "./components/InstanceChart";
import InstanceTable from "./components/InstanceTable";
import RecommendationPanel from "./components/RecommendationPanel";

function App() {

    const [dashboard, setDashboard] = useState(null);
    const [lastUpdated, setLastUpdated] = useState("");

    useEffect(() => {

        const loadDashboard = () => {

            api.get("/api/dashboard")

                .then((res) => {

                    setDashboard(res.data);
                    setLastUpdated(new Date().toLocaleTimeString());

                })

                .catch((err) => {

                    console.log(err);

                });

        };

        loadDashboard();

        const interval = setInterval(loadDashboard, 30000);

        return () => clearInterval(interval);

    }, []);

    if (!dashboard) {

        return (

            <div className="min-h-screen bg-slate-900 flex items-center justify-center">

                <div className="text-center">

                    <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-cyan-400 mx-auto"></div>

                    <h2 className="text-white text-2xl mt-6">

                        Loading Cloud Dashboard...

                    </h2>

                </div>

            </div>

        );

    }

    return (

        <div className="min-h-screen bg-slate-900 text-white">

            <div className="max-w-7xl mx-auto p-10">

                {/* Header */}

                <div className="mb-10">

                    <h1 className="text-6xl font-bold">

                        ☁ Cloud Cost Optimizer

                    </h1>

                    <p className="text-gray-400 mt-3 text-lg">

                        AWS EC2 Cost Monitoring Dashboard

                    </p>

                </div>

                {/* Dashboard Cards */}

                <DashboardCards dashboard={dashboard} />

                {/* Charts */}

                <div className="grid lg:grid-cols-2 gap-8 mt-8">

                    <InstanceChart dashboard={dashboard} />

                    <CostChart dashboard={dashboard} />

                </div>

                {/* EC2 Table */}

                <InstanceTable />

                {/* Recommendation Cards */}

                <RecommendationPanel />

                {/* Footer */}

                <div className="text-center text-gray-500 mt-10">

                    Last Updated : {lastUpdated}

                    <br />

                    Auto Refresh : Every 30 Seconds

                </div>

            </div>

        </div>

    );

}

export default App;