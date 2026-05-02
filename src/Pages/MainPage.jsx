import React from "react";
import "../CSS/Mainpage.css";
import { TbCurrencyNaira } from "react-icons/tb";

const MainPage = () => {
  const data = ["John Deo", "Logout"];
  return (
    <section className="mainpage">
      <article className="Header">
        <h1>The Curve Bank</h1>
      </article>
      <section className="body">
        <article className="paymentpage">
          <div className="Fcontainers">
            <p>Transfer Funds</p>
          </div>
          <div className="containers">
            <label>From Account</label>
            <select name="" id="" className="transInput">
              <option value="Checking">Checking</option>
              <option value="Savings">Savings</option>
              <option value="Current">Current</option>
            </select>
          </div>
          <div className="containers">
            <label>Reciepient Full Name </label>
            <input
              type="text"
              placeholder="E.g., John Smith"
              className="transInput"
            />
          </div>
          <div className="containers">
            <label>Reciepient Account Number </label>
            <input
              type="text"
              placeholder="E.g.,987854514"
              className="transInput"
            />
          </div>
          <div className="containers">
            <label>Amount </label>
            <input
              type="number"
              placeholder="&#8358; 0.00"
              className="transInput"
            />
          </div>
          <div className="containers">
            <label> Memo (optional)</label>
            <textarea
              placeholder="Rent, dinner, etc."
              className="memo"
            ></textarea>
          </div>
          <button>Send Transfer</button>
        </article>

        <article className="amountSide">
          <section className="blanceBar">
            <p>Total Availeble Balance</p>
            <h1>
              <TbCurrencyNaira className="Naira" />
              12, 450.80
            </h1>
            <p>
              Across <span>2</span> accounts
            </p>
          </section>
          <section className="historyBar">
            <h3>Transaction History</h3>
            <ul>
              <li>Feed</li>
            </ul>
          </section>
        </article>
      </section>
    </section>
  );
};

export default MainPage;
