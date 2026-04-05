import React from "react";
import SummaryCard from "./SummaryCard";
import Charts from "./Charts";
import Transactions from "./Transactions";
import Insights from "./Insights";
import "../App.css";

const Dashboard = ({ role }) => {
  return (
    <div className="dashboard">

      {/* Summary Cards */}
      <div className="cards">
        <SummaryCard title="Total Balance" amount="50,000" />
        <SummaryCard title="Income" amount="80,000" />
        <SummaryCard title="Expenses" amount="30,000" />
      </div>

      {/* Charts */}
      <Charts />

      {/* Transactions */}
      <Transactions role={role} />

      {/* Insights */}
      <Insights />

    </div>
  );
};

export default Dashboard;