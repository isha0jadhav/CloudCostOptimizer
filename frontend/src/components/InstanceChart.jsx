import {

    Chart as ChartJS,

    CategoryScale,

    LinearScale,

    BarElement,

    Tooltip,

    Legend

} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(

    CategoryScale,

    LinearScale,

    BarElement,

    Tooltip,

    Legend

);

function InstanceChart({ dashboard }) {

    const data = {

        labels: [

            "Running",

            "Idle",

            "Healthy"

        ],

        datasets: [

            {

                label: "Instances",

                data: [

                    dashboard.RunningInstances,

                    dashboard.IdleInstances,

                    dashboard.HealthyInstances

                ]

            }

        ]

    }

    return (

        <div className="bg-slate-800 rounded-xl p-6 mt-8">

            <h2 className="text-xl mb-4">

                Instance Overview

            </h2>

            <Bar data={data}/>

        </div>

    )

}

export default InstanceChart;