import React from "react";

function Balance({ transactions }) {
  const amounts = transactions.map((t) => t.amount);

  const balance = amounts.reduce((acc, item) => acc + item, 0);
  const income = amounts
    .filter((a) => a > 0)
    .reduce((acc, item) => acc + item, 0);
  const expense = amounts
    .filter((a) => a < 0)
    .reduce((acc, item) => acc + item, 0);

  return (
    <div>
      <h2>Balance: ₹{balance}</h2>
      <h3 style={{ color: "green" }}>Income: ₹{income}</h3>
      <h3 style={{ color: "red" }}>Expense: ₹{Math.abs(expense)}</h3>
    </div>
  );
}

export default Balance;