import React from "react";

function TransactionList({ transactions, deleteTransaction }) {
  return (
    <div>
      <h3>History</h3>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {transactions.map((t) => (
          <li
            key={t.id}
            style={{
              margin: "10px 0",
              padding: "12px",
              border: "1px solid #ddd",
              borderRadius: "8px",
              backgroundColor: "#f9f9f9",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            {/* Left Side */}
            <div>
              <strong>{t.text}</strong>  
              <br />
              <small>{t.category}</small>
            </div>

            {/* Right Side */}
            <div style={{ textAlign: "right" }}>
              <span
                style={{
                  color: t.amount > 0 ? "green" : "red",
                  fontWeight: "bold",
                }}
              >
                ₹{t.amount}
              </span>

              <br />

              <button
                onClick={() => deleteTransaction(t.id)}
                style={{
                  marginTop: "5px",
                  padding: "5px 8px",
                  background: "red",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                ❌
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TransactionList;