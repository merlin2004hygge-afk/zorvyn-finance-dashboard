import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell
} from "recharts";
import "../App.css";

const lineData = [
  { name: "Jan", balance: 20000 },
  { name: "Feb", balance: 30000 },
  { name: "Mar", balance: 25000 },
  { name: "Apr", balance: 40000 },
];

const pieData = [
  { name: "Food", value: 10000 },
  { name: "Rent", value: 15000 },
  { name: "Shopping", value: 5000 },
];

const COLORS = ["#3b82f6", "#10b981", "#ef4444"];

const Charts = () => {
  return (
    <div className="charts">


      <div className="chart-box">
        <h3>Balance Trend</h3>
        <LineChart width={300} height={200} data={lineData}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="balance" stroke="#3b82f6" />
        </LineChart>
      </div>


      <div className="chart-box">
        <h3>Spending Breakdown</h3>
        <PieChart width={300} height={200}>
          <Pie data={pieData} dataKey="value" outerRadius={80}>
            {pieData.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </div>

    </div>
  );
};

export default Charts;