import "../Styles/Pages/payBill.scss";

function PayBill() {
  return (
    <div className="pay-bill-dashboard">
      <div className="header">
        <h2>Electric Bill Dashboard</h2>
        <button className="settings-btn">⚙️ Settings</button>
      </div>

      {/* Summary */}
      <div className="summary-section">
        <h3>Current Bill Summary</h3>
        <ul>
          <li><strong>Customer ID:</strong> 123456</li>
          <li><strong>Billing Month:</strong> April 2025</li>
          <li><strong>Due Date:</strong> 25 April 2025</li>
          <li><strong>Status:</strong> Unpaid</li>
          <li><strong>Amount:</strong> $78.50</li>
        </ul>
      </div>

      {/* Payment Form */}
      <div className="payment-form">
        <h3>Make a Payment</h3>
        <div className="form-row">
          <label htmlFor="payment-method">Payment Method</label>
          <select id="payment-method">
            <option>Credit Card</option>
            <option>Mobile Money</option>
            <option>Bank Transfer</option>
          </select>
        </div>

        <div className="form-row">
          <label htmlFor="account-number">Card / Account Number</label>
          <div className="input-group">
            <select className="country-code">
              <option value="+1">+1 (US)</option>
              <option value="+44">+44 (UK)</option>
              <option value="+91">+91 (India)</option>
              <option value="+254">+254 (Kenya)</option>
              <option value="+61">+61 (Australia)</option>
            </select>
            <input
              type="text"
              id="account-number"
              placeholder="Enter your payment number"
            />
          </div>
        </div>

        <div className="form-row">
          <label htmlFor="amount">Amount</label>
          <input
            type="number"
            id="amount"
            placeholder="Enter amount (e.g., 78.50)"
          />
        </div>

        <button className="pay-btn">💸 Pay Now</button>
      </div>

      {/* Payment History */}
      <div className="history-section">
        <h3>Payment History</h3>
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Month</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>March 25</td>
              <td>March 2025</td>
              <td>$72.30</td>
              <td>Paid</td>
            </tr>
            <tr>
              <td>Feb 25</td>
              <td>Feb 2025</td>
              <td>$70.10</td>
              <td>Paid</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PayBill;
