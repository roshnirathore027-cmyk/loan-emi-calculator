
import { useState } from "react";
import "./App.css";

function App() {
  const [amount, setAmount] = useState("500000");
  const [rate, setRate] = useState("10");
  const [tenure, setTenure] = useState("5");

  const P = Number(amount);
  const annualRate = Number(rate);
  const years = Number(tenure);

  let error = "";

  if (amount === "" || !Number.isFinite(P) || P <= 0 || P > 100000000) {
    error = "Enter a valid loan amount.";
  } else if (rate === "" || !Number.isFinite(annualRate) || annualRate < 0 || annualRate > 100) {
    error = "Interest rate must be between 0 and 100%.";
  } else if (tenure === "" || !Number.isFinite(years) || years <= 0 || years > 50) {
    error = "Tenure must be between 1 and 50 years.";
  }

  let result = null;

  if (!error) {
    const n = years * 12;
    const r = annualRate / 1200;

    const emi = r === 0
      ? P / n
      : (P * r * Math.pow(1 + r, n)) /
        (Math.pow(1 + r, n) - 1);

    result = {
      emi,
      totalInterest: emi * n - P,
      totalPayment: emi * n,
    };
  }

  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);

  return (
    <div className="app">
      <nav className="navbar">
        <div className="brand">Fin<span>Wise</span></div>
        <div className="nav-label">LOAN EMI CALCULATOR</div>
      </nav>

      <main className="container">
        <section className="heading">
          <p className="eyebrow">SMART FINANCIAL PLANNING</p>
          <h1>Calculate Your <span>Loan EMI</span></h1>
          <p>Plan your monthly payments with confidence.</p>
        </section>

        <div className="calculator">
          <section className="input-panel">
            <h2>Loan Details</h2>
            <p className="section-description">Enter your loan information below.</p>

            <div className="form-group">
              <label htmlFor="amount">Loan Amount (₹)</label>
              <input id="amount" type="number" value={amount}
                onChange={(e) => setAmount(e.target.value)} />
            </div>

            <div className="form-group">
              <label htmlFor="rate">Interest Rate (% per annum)</label>
              <input id="rate" type="number" step="0.1" value={rate}
                onChange={(e) => setRate(e.target.value)} />
            </div>

            <div className="form-group">
              <label htmlFor="tenure">Loan Tenure (Years)</label>
              <input id="tenure" type="number" value={tenure}
                onChange={(e) => setTenure(e.target.value)} />
            </div>

            {error && <p className="error">{error}</p>}
          </section>

          <section className="result-panel">
            <p className="result-label">YOUR MONTHLY EMI</p>
            <h2>{result ? formatCurrency(result.emi) : "—"}</h2>
            <div className="result-divider"></div>

            <div className="result-row">
              <span>Loan Amount</span>
              <strong>{formatCurrency(P || 0)}</strong>
            </div>

            <div className="result-row">
              <span>Total Interest</span>
              <strong>{result ? formatCurrency(result.totalInterest) : "—"}</strong>
            </div>

            <div className="result-row total-row">
              <span>Total Payment</span>
              <strong>{result ? formatCurrency(result.totalPayment) : "—"}</strong>
            </div>

            <p className="note">
              * This is an estimated EMI. Actual bank calculations may vary.
            </p>
          </section>
        </div>
      </main>

      <footer>© 2026 FinWise. All rights reserved.</footer>
    </div>
  );
}

export default App;
