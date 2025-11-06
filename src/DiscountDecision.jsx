// DiscountDecision.jsx
import React, { useState } from "react";

export default function DiscountDecision() {
  const [membership, setMembership] = useState("none"); // 'gold', 'regular', 'none'
  const [total, setTotal] = useState("");
  const [result, setResult] = useState(null);

  const calculateDecision = (membershipType, totalAmount) => {
    const t = parseFloat(totalAmount);
    if (isNaN(t) || t < 0) return { error: "Invalid purchase total" };

    const isGold = membershipType === "gold";
    const isRegular = membershipType === "regular";
    const isOver100k = t > 100000;

    // Rule 1: Gold & >100k
    if (isGold && isOver100k)
      return { discount: "20%", shipping: "Free Shipping" };
    // Rule 2: Gold & <=100k
    if (isGold && !isOver100k)
      return { discount: "20%", shipping: "10% Shipping Discount" };
    // Rule 3: Regular & >100k
    if (isRegular && isOver100k)
      return { discount: "10%", shipping: "5% Shipping Discount" };
    // Rule 4: Regular & <=100k
    if (isRegular && !isOver100k)
      return { discount: "0%", shipping: "No Shipping Discount" };
    // Rule 5: No membership
    return {
      discount: "0%",
      shipping: "No Shipping Discount",
      extra: "Prompt to create account",
    };
  };

  const handleCalculate = () => {
    const res = calculateDecision(membership, total);
    setResult(res);
  };

  return (
    <div className="p-4 max-w-md mx-auto bg-white rounded-xl shadow-md">
      <h2 className="text-xl font-semibold mb-2">Membership Decision Test</h2>

      <label className="block mb-2">
        Membership:
        <select
          value={membership}
          onChange={(e) => setMembership(e.target.value)}
          className="ml-2 border p-1 rounded"
        >
          <option value="none">None</option>
          <option value="regular">Regular</option>
          <option value="gold">Gold</option>
        </select>
      </label>

      <label className="block mb-2">
        Total Purchase:
        <input
          type="number"
          value={total}
          onChange={(e) => setTotal(e.target.value)}
          className="ml-2 border p-1 rounded w-32"
        />
      </label>

      <button
        onClick={handleCalculate}
        className="px-3 py-1 bg-blue-500 text-white rounded"
      >
        Calculate
      </button>

      {result && (
        <div className="mt-4">
          <p>Discount: {result.discount || "-"}</p>
          <p>Shipping: {result.shipping || "-"}</p>
          {result.extra && <p>Action: {result.extra}</p>}
        </div>
      )}
    </div>
  );
}
