import StatCard from "./StatCard";

function DashboardCards({ dashboard }) {

    return (

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mt-8">

            <StatCard
                title="Running"
                value={dashboard.RunningInstances}
                color="text-green-400"
            />

            <StatCard
                title="Idle"
                value={dashboard.IdleInstances}
                color="text-yellow-400"
            />

            <StatCard
                title="Monthly Cost"
                value={`$${dashboard.EstimatedMonthlyCost}`}
                color="text-red-400"
            />

            <StatCard
                title="Savings"
                value={`$${dashboard.PotentialSavings}`}
                color="text-cyan-400"
            />

            <StatCard
                title="Health"
                value={`${dashboard.HealthScore}%`}
                color="text-blue-400"
            />

        </div>

    )

}

export default DashboardCards;