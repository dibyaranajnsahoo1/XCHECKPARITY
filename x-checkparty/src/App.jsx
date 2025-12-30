import { useState } from "react";
import "./App.css";

function App() {
  const [number, setNumber] = useState("");
  const [message, setMessage] = useState("");

  const handleCheck = () => {
    if (number.trim() === "" || isNaN(number)) {
      setMessage("Not a valid number!");
      return;
    }

    const num = Number(number);

    if (num % 2 === 0) {
      setMessage(`The number ${num} is even!`);
    } else {
      setMessage(`Oops, ${num} is odd!`);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Even or Odd Checker</h2>

        <input
          type="text"
          name="number"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          placeholder="Enter a number"
        />

        <button onClick={handleCheck}>Check</button>

        {message && <p className="message">{message}</p>}
      </div>
    </div>
  );
}

export default App;