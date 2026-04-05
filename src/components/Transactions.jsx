import React, { useState, useEffect } from "react";
import "../App.css";

const initialData = [
  { id: 1, date: "2026-04-01", category: "Food", amount: 500, type: "expense" },
  { id: 2, date: "2026-04-02", category: "Salary", amount: 50000, type: "income" },
  { id: 3, date: "2026-04-03", category: "Shopping", amount: 2000, type: "expense" },
];

const Transactions = ({ role }) => {

  const [data, setData] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : initialData;
  });

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const [newItem, setNewItem] = useState({
    date: "",
    category: "",
    amount: "",
    type: "expense",
  });


  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(data));
  }, [data]);


  const filteredData = data
    .filter((item) =>
      item.category.toLowerCase().includes(search.toLowerCase())
    )
    .filter((item) => filter === "all" || item.type === filter);


  const addTransaction = () => {
    if (!newItem.date || !newItem.category || !newItem.amount) return;

    setData([
      ...data,
      { ...newItem, id: Date.now(), amount: Number(newItem.amount) },
    ]);

    setNewItem({ date: "", category: "", amount: "", type: "expense" });
  };


  const exportCSV = () => {
    const csv = [
      ["Date", "Category", "Amount", "Type"],
      ...data.map(item => [item.date, item.category, item.amount, item.type])
    ]
      .map(e => e.join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "transactions.csv";
    a.click();
  };

  return (
    <div className="transactions">

      <h2>Transactions</h2>

      {/* Search + Filter */}
      <div className="controls">
        <input
          type="text"
          placeholder="Search by category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search"
        />

        <select onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <button onClick={exportCSV}>Export CSV</button>
      </div>

      {/* ADMIN ONLY FORM */}
      {role === "admin" && (
        <div className="add-form">
          <input
            type="date"
            value={newItem.date}
            onChange={(e) => setNewItem({ ...newItem, date: e.target.value })}
          />
          <input
            type="text"
            placeholder="Category"
            value={newItem.category}
            onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
          />
          <input
            type="number"
            placeholder="Amount"
            value={newItem.amount}
            onChange={(e) => setNewItem({ ...newItem, amount: e.target.value })}
          />
          <select
            value={newItem.type}
            onChange={(e) => setNewItem({ ...newItem, type: e.target.value })}
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>

          <button onClick={addTransaction}>Add</button>
        </div>
      )}

      {/* Table */}
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Category</th>
            <th>Amount</th>
            <th>Type</th>
          </tr>
        </thead>

        <tbody>
          {filteredData.map((item) => (
            <tr key={item.id}>
              <td>{item.date}</td>
              <td>{item.category}</td>
              <td>₹{item.amount}</td>
              <td style={{ color: item.type === "income" ? "green" : "red" }}>
                {item.type}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
};

export default Transactions;