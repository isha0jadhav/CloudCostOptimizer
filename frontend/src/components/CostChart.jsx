import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
    ArcElement,
    Tooltip,
    Legend
);

function CostChart({ dashboard }) {

    const data = {

        labels: [
            "Monthly Cost",
            "Potential Savings"
        ],

        datasets: [

            {

                data: [

                    dashboard.EstimatedMonthlyCost,

                    dashboard.PotentialSavings

                ],

                backgroundColor: [

                    "#ef4444",

                    "#06b6d4"

                ]

            }

        ]

    }

    return (

        <div className="bg-slate-800 rounded-xl p-6 mt-8">

            <h2 className="text-xl mb-4">

                Cost Overview

            </h2>

            <div className="w-80">

                <Pie data={data}/>

            </div>

        </div>

    )

}

export default CostChart;