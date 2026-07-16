import { useEffect, useState } from "react";

import api, {
    stopInstance,
    startInstance,
    rebootInstance
} from "../services/api";

function InstanceTable() {

    const [instances, setInstances] = useState([]);

    const [search, setSearch] = useState("");

    const loadInstances = () => {

        api.get("/api/instances")

            .then((res) => {

                setInstances(res.data);

            });

    };

    useEffect(() => {

        loadInstances();

        const interval = setInterval(loadInstances, 30000);

        return () => clearInterval(interval);

    }, []);

    const filtered = instances.filter((item) =>

        item.InstanceId.toLowerCase().includes(search.toLowerCase()) ||

        item.InstanceName.toLowerCase().includes(search.toLowerCase())

    );

    const handleStop = async (id) => {

        if (!window.confirm("Stop this instance?")) return;

        await stopInstance(id);

        alert("Stopping Instance...");

        loadInstances();

    };

    const handleStart = async (id) => {

        if (!window.confirm("Start this instance?")) return;

        await startInstance(id);

        alert("Starting Instance...");

        loadInstances();

    };

    const handleReboot = async (id) => {

        if (!window.confirm("Reboot this instance?")) return;

        await rebootInstance(id);

        alert("Rebooting Instance...");

        loadInstances();

    };

    return (

        <div className="bg-slate-800 rounded-xl p-6 mt-8 overflow-x-auto">

            <div className="flex justify-between mb-6">

                <h2 className="text-2xl font-bold">

                    EC2 Instances

                </h2>

                <input

                    placeholder="Search..."

                    className="bg-slate-700 rounded-lg px-4 py-2"

                    value={search}

                    onChange={(e)=>setSearch(e.target.value)}

                />

            </div>

            <table className="w-full">

                <thead>

                    <tr className="border-b border-slate-600">

                        <th className="py-3 text-left">Name</th>

                        <th>ID</th>

                        <th>CPU</th>

                        <th>State</th>

                        <th>Recommendation</th>

                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        filtered.map((item)=>(

                            <tr

                                key={item.InstanceId}

                                className="border-b border-slate-700"

                            >

                                <td className="py-4">

                                    {item.InstanceName}

                                </td>

                                <td>

                                    {item.InstanceId}

                                </td>

                                <td>

                                    {item.CPU}%

                                </td>

                                <td>

                                    {

                                        item.State==="running"

                                        ?

                                        <span className="text-green-400">

                                            ● Running

                                        </span>

                                        :

                                        <span className="text-red-400">

                                            ● Stopped

                                        </span>

                                    }

                                </td>

                                <td>

                                    {item.Recommendation}

                                </td>

                                <td className="space-x-2">

                                    <button

                                        onClick={()=>handleStart(item.InstanceId)}

                                        className="bg-green-600 hover:bg-green-700 px-3 py-1 rounded"

                                    >

                                        Start

                                    </button>

                                    <button

                                        onClick={()=>handleStop(item.InstanceId)}

                                        className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded"

                                    >

                                        Stop

                                    </button>

                                    <button

                                        onClick={()=>handleReboot(item.InstanceId)}

                                        className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded"

                                    >

                                        Reboot

                                    </button>

                                </td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}

export default InstanceTable;