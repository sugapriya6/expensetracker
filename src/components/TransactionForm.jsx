import React, { useState } from "react";

function TransactionForm({ addTransaction }) {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [type, setType] = useState("Expense");

  const inputStyle = {
    width: "100%",
    padding: "10px",
    marginBottom: "12px",
    boxSizing: "border-box",
    borderRadius: "5px",
    border: "1px solid #ccc"
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text || !amount) return;

    const finalAmount = type === "Expense" ? -amount : +amount;

    const newTransaction = {
      id: Date.now(),
      text,
      amount: Number(finalAmount),
      category: type === "Expense" ? category : "", // ✅ only for expense
      type,
    };

    addTransaction(newTransaction);

    // reset fields
    setText("");
    setAmount("");
    setCategory("Food");
    setType("Expense");
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        border: "1px solid #ddd",
        padding: "20px",
        borderRadius: "10px",
        marginTop: "20px",
        backgroundColor: "#f9f9f9"
      }}
    >
      <h3 style={{ marginBottom: "15px" }}>Add Transaction</h3>

      {/* Description */}
      <input
        type="text"
        placeholder="e.g., Food, Salary"
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={inputStyle}
      />

      {/* Amount */}
      <input
        type="number"
        placeholder="Enter amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        style={inputStyle}
      />

      {/* Type Dropdown */}
      <select
        value={type}
        onChange={(e) => {
          const selectedType = e.target.value;
          setType(selectedType);

          // ✅ reset category when switching
          if (selectedType === "Income") {
            setCategory("");
          } else {
            setCategory("Food");
          }
        }}
        style={inputStyle}
      >
        <option value="Expense">Expense</option>
        <option value="Income">Income</option>
      </select>

      {/* ✅ Category ONLY for Expense */}
      {type === "Expense" && (
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={inputStyle}
        >
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Shopping">Shopping</option>
          <option value="Bills">Bills</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Others">Others</option>
        </select>
      )}

      {/* Button */}
      <button
        type="submit"
        style={{
          width: "100%",
          padding: "12px",
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
          borderRadius: "5px",
          fontWeight: "bold",
          cursor: "pointer"
        }}
      >
        Add Transaction
      </button>
    </form>
  );
}

export default TransactionForm;