// `https://api.frankfurter.app/latest?amount=100&from=EUR&to=USD`

import { useEffect, useState } from "react";

export default function App() {
  const [amount, setAmount] = useState("");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");
  const [exchangeRate, setExchangeRate] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  useEffect(
    function () {
      const controller = new AbortController();
      async function fetchDetails() {
        if (isNaN(amount) || amount === "") return;
        if (fromCurrency === toCurrency) {
          setExchangeRate(amount);
          return;
        }
        try {
          setIsLoading(true);
          const response = await fetch(
            `https://api.frankfurter.app/latest?amount=${amount}&from=${fromCurrency}&to=${toCurrency}`,
            { signal: controller.signal }
          );
          if (!response.ok) {
            throw new Error("Unable to fetch");
          }
          const data = await response.json();
          setExchangeRate(data.rates[toCurrency]);
          console.log(data.rates[toCurrency]);
        } catch (err) {
          if (err.name !== "AbortError") {
            console.log("Error , please make sure u enter numeric values");
          }
        } finally {
          setIsLoading(false);
        }
      }
      fetchDetails();

      return function () {
        controller.abort();
      };
    },
    [amount, fromCurrency, toCurrency]
  );
  // in the useEffect whenever any dependency changes cleanup function is executed . when i change amount then it triggers clean up function which aborts previously made fetch requests.
  return (
    <div className="App">
      <input
        type="text"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <select
        value={fromCurrency}
        onChange={(e) => setFromCurrency(e.target.value)}
      >
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="CAD">CAD</option>
        <option value="INR">INR</option>
      </select>
      <select
        value={toCurrency}
        onChange={(e) => setToCurrency(e.target.value)}
      >
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="CAD">CAD</option>
        <option value="INR">INR</option>
      </select>
      <p> {isLoading ? <Loader /> : <span>Amount is {exchangeRate}</span>}</p>
    </div>
  );
}

function Loader() {
  return <p style={{ color: "green", opacity: 5 }}>......</p>;
}
