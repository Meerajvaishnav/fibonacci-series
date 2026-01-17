import React, { useState } from "react";

export default function Fibonacci() {
  const [num, setNum] = useState("");
  const [series, setSeries] = useState([]);

  const generateFibonacci = () => {
    let n = parseInt(num);
    if (n <= 0) return;

    let fib = [0, 1];
    for (let i = 2; i < n; i++) {
      fib.push(fib[i - 1] + fib[i - 2]);
    }
    setSeries(fib.slice(0, n));
  };

  return (
    <div className="factorial-container">
      <h2>Fibonacci Series</h2>
      <input
        type="number"
        value={num}
        onChange={(e) => setNum(e.target.value)}
        placeholder="Enter how many numbers"
      />
      <br /><br />
      <button onClick={generateFibonacci}>Generate</button>
      <br /><br />
      {series.length > 0 && <h3>{series.join(", ")}</h3>}
    </div>
  );
}
