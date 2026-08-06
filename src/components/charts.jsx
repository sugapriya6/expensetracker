import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";

function Charts({ transactions }) {
  // ✅ Category-wise data (Pie Chart)
  const categoryData = [];

  const categories = ["Food", "Travel", "Shopping"];

  categories.forEach((cat) => {
    const total = transactions
      .filter((t) => t.category === cat)
      .reduce((acc, curr) => acc + Math.abs(curr.amount), 0);

    if (total > 0) {
      categoryData.push({ name: cat, value: total });
    }
  });

  // ✅ Income vs Expense (Bar Chart)
  const income = transactions
    .filter((t) => t.amount > 0)
    .reduce((acc, curr) => acc + curr.amount, 0);

  const expense = transactions
    .filter((t) => t.amount < 0)
    .reduce((acc, curr) => acc + Math.abs(curr.amount), 0);

  const barData = [
    { name: "Income", amount: income },
    { name: "Expense", amount: expense },
  ];

  return (
    <div style={{ marginTop: "30px" }}>
      <h3>Analytics</h3>

      {/* 🔵 Pie Chart */}
      <PieChart width={300} height={300}>
        <Pie
          data={categoryData}
          dataKey="value"
          outerRadius={100}
          label
        >
          {categoryData.map((entry, index) => (
            <Cell key={index} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>

      {/* 📊 Bar Chart */}
      <BarChart width={400} height={300} data={barData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="amount" />
      </BarChart>
    </div>
  );
}

export default Charts;