import "../Styles/Pages/services.scss";

function Services() {
  return (
    <div className="services_page">
      <h1>Our Services</h1>

      <section>
        <h2>Electronic Bill Payment Platform</h2>
        <p>
          Our core product is an online platform that allows customers to pay their electricity bills from anywhere,
          using any device. It's built to be fast, secure, and incredibly easy to use.
        </p>
      </section>

      <section>
        <h2>What We Offer</h2>
        <ul>
          <li>
            <strong>Secure Account Management:</strong> Customers can register, log in, and manage their profiles with confidence.
          </li>
          <li>
            <strong>Bill Viewing:</strong> Real-time access to current and historical electricity bills.
          </li>
          <li>
            <strong>Multi-Method Payment Support:</strong> Pay using Zaad, Edahab, credit card, or debit card.
          </li>
          <li>
            <strong>Instant Payment Confirmation:</strong> Customers get immediate feedback after a successful payment.
          </li>
          <li>
            <strong>Email Notifications:</strong> Get notified before bills are due — including due date, amount, and a payment link.
          </li>
          <li>
            <strong>Full Payment History:</strong> All transactions are recorded and viewable at any time.
          </li>
          <li>
            <strong>Money Transfer Services:</strong> Easily transfer money via Zaad and Edahab to other users or service providers.
          </li>
        </ul>
      </section>

      <section>
        <h2>Benefits for Customers</h2>
        <p>
          Save time, avoid queues, and gain peace of mind with a secure and efficient bill payment process. Our system is available 24/7 — no need to plan your day around a visit to a payment office.
        </p>
      </section>

      <section>
        <h2>Benefits for Organizations</h2>
        <p>
          Reduce operational overhead, eliminate manual entry errors, and improve customer satisfaction. Our platform can be tailored to fit your workflow and scaled as your needs grow.
        </p>
      </section>
    </div>
  );
}

export default Services;
