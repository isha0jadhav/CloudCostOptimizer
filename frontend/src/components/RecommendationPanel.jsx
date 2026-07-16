import { useEffect, useState } from "react";
import api from "../services/api";

function RecommendationPanel() {

    const [recommendations, setRecommendations] = useState([]);

   useEffect(() => {

    const load = () => {

        api.get("/api/dashboard")

            .then((res)=>{

                setDashboard(res.data);

            });

    }

    load();

    const interval = setInterval(load,30000);

    return ()=>clearInterval(interval);

},[]);

    return (

        <div className="bg-slate-800 rounded-xl p-6 mt-8">

            <h2 className="text-2xl font-semibold mb-6">

                Optimization Recommendations

            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">

                {

                    recommendations.map((item) => (

                        <div
                            key={item.InstanceId}
                            className="bg-slate-700 rounded-xl p-5 shadow hover:scale-105 transition"
                        >

                            <h3 className="text-yellow-400 font-bold text-xl">

                                ⚠ {item.Recommendation}

                            </h3>

                            <p className="mt-4">

                                <b>Instance</b>

                                <br/>

                                {item.InstanceId}

                            </p>

                            <p className="mt-3">

                                CPU : {item.CPU}%

                            </p>

                            <p>

                                Type : {item.Type}

                            </p>

                            <p>

                                Potential Saving

                            </p>

                            <h2 className="text-cyan-400 text-3xl font-bold">

                                ${item.PotentialSavings}

                            </h2>

                        </div>

                    ))

                }

            </div>

        </div>

    )

}

export default RecommendationPanel;