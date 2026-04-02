import React from "react";
import {
  IndianRupee,
  Shield,
  TrendingUp,
  Clock,
  CloudRain,
  Thermometer,
  Wind,
  Wifi,
} from "lucide-react";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50 px-6 py-6">

      {/* HEADER */}
      <header className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">
          Welcome back, Raju 👋
        </h1>
        <p className="text-gray-500 mt-1 text-sm">
          Your coverage is active · Zone: Mumbai South
        </p>
      </header>

      {/* KPI CARDS */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        <KpiCard title="Weekly Earnings" value="₹4,280" change="+12%" icon={<IndianRupee />} />
        <KpiCard title="Coverage Plan" value="Standard" change="All triggers" icon={<Shield />} />
        <KpiCard title="Payouts Received" value="₹2,380" change="This month" icon={<TrendingUp />} />
        <KpiCard title="Next Premium" value="₹45" change="TBA" icon={<Clock />} />
      </section>

      {/* MAIN GRID */}
      <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* LEFT */}
        <div className="xl:col-span-2 space-y-6">

          {/* LIVE ZONE STATUS */}
          <Card title="Live Zone Status">
            <StatusItem icon={<CloudRain />} label="Rain" value="12mm/hr · Normal" status="good" />
            <StatusItem icon={<Thermometer />} label="Heatwave" value="41°C · Watch" status="warning" />
            <StatusItem icon={<Wind />} label="AQI" value="AQI 142 · Moderate" status="good" />
            <StatusItem icon={<Wifi />} label="App Status" value="All platforms online" status="good" />
          </Card>

          {/* EARNINGS DNA (GREEN THEME) */}
          <Card title="Earnings DNA" type="dna">
            <ProgressBlock label="Daily Average" value="₹612" percent={72} note="72% of zone average" />
            <ProgressBlock label="Active Hours" value="11.2 hrs" percent={85} note="85% consistency" />
            <ProgressBlock label="Trust Score" value="92/100" percent={92} note="Excellent · Faster payouts" />
          </Card>

        </div>

        {/* RIGHT */}
        <div className="space-y-6">

          {/* PAYOUTS */}
          <Card title="Recent Payouts">
            <PayoutItem title="Heavy Rain" time="Mar 28 · 12 min" amount="₹238" />
            <PayoutItem title="AQI Spike" time="Mar 22 · 8 min" amount="₹185" />
            <PayoutItem title="Platform Outage" time="Mar 15 · 15 min" amount="₹160" />
          </Card>

        </div>

      </section>
    </div>
  );
}

/* 🔹 COMPONENTS */

const Card = ({ title, children, type }) => (
  <div
    className={`rounded-2xl border p-6 shadow-sm ${
      type === "dna"
        ? "bg-green-50 border-green-100"
        : "bg-white border-gray-100"
    }`}
  >
    <h2
      className={`text-sm font-semibold mb-4 ${
        type === "dna" ? "text-green-700" : "text-gray-900"
      }`}
    >
      {title}
    </h2>
    <div className="space-y-4">{children}</div>
  </div>
);

const KpiCard = ({ title, value, change, icon }) => (
  <div className="bg-blue-200 rounded-2xl border border-gray-100 p-5 flex justify-between items-start shadow-sm hover:shadow-md transition">
    <div>
      <p className="text-xs text-gray-900">{title}</p>
      <h3 className="text-xl font-semibold text-gray-900 mt-1">{value}</h3>
      <p className="text-xs text-gray-400 mt-1">{change}</p>
    </div>
    <div className="bg-gray-100 p-2 rounded-lg text-blue-600">
      {icon}
    </div>
  </div>
);

const StatusItem = ({ icon, label, value, status }) => (
  <div className="flex justify-between items-center">
    <div className="flex items-center gap-3">
      <div className="bg-blue-100 p-2 rounded-lg">{icon}</div>
      <div>
        <p className="text-sm font-medium text-gray-900">{label}</p>
        <p className="text-xs text-gray-900">{value}</p>
      </div>
    </div>
    <StatusBadge status={status} />
  </div>
);

const StatusBadge = ({ status }) => {
  if (status === "good")
    return (
      <span className="relative flex h-3 w-3">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
      </span>
    );

  if (status === "warning")
    return (
      <span className="relative flex h-3 w-3">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-3 w-3 bg-orange-500"></span>
      </span>
    );
};

const PayoutItem = ({ title, time, amount }) => (
  <div className="flex justify-between items-center bg-blue-50 px-4 py-3 rounded-xl">
    <div>
      <p className="text-sm font-medium text-gray-900">{title}</p>
      <p className="text-xs text-gray-900">{time}</p>
    </div>
    <div className="text-right">
    <p className="text-lg font-bold text-gray-900">{amount}</p>
      <span className="text-sm text-green-600">Credited</span>
    </div>
  </div>
);

const ProgressBlock = ({ label, value, percent, note }) => (
  <div>
    <div className="flex justify-between text-sm">
      <span className="text-gray-900">{label}</span>
      <span className="font-medium text-gray-900">{value}</span>
    </div>

    <div className="w-full h-2 bg-green-100 rounded mt-2">
      <div
        className="h-2 bg-green-500 rounded"
        style={{ width: `${percent}%` }}
      />
    </div>

    <p className="text-xs text-gray-500 mt-1">{note}</p>
  </div>
);