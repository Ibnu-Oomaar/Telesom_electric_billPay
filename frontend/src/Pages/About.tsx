import "../Styles/Pages/about.scss"

function About() {
  return (
    <div className="about_page">
      <h1>About Us</h1>

      <section className="intro">
        <p>
          We are a dedicated software team based in Hargeisa, Somaliland, committed to building secure and user-friendly web applications.
          Our mission is to simplify everyday processes using technology — starting with the way electricity bills are paid in our communities.
        </p>
      </section>

      <section className="vision">
        <h2>Our Vision</h2>
        <p>
          To revolutionize utility payment systems in Somalia by introducing smart, digital, and accessible platforms that enhance customer convenience and operational efficiency.
        </p>
      </section>

      <section className="story">
        <h2>Our Story</h2>
        <p>
          The idea for this platform came from the frustration of standing in long queues and dealing with manual paperwork just to pay a monthly bill.
          We knew there had to be a better way. So we decided to build an electronic bill payment system — one that’s fast, secure, and works from your phone or computer anytime.
        </p>
        <p>
          Our team combines experience in frontend and backend technologies like React.js, Node.js, and PostgreSQL, ensuring a robust and scalable solution.
        </p>
      </section>

      <section className="commitment">
        <h2>Our Commitment</h2>
        <p>
          We are not just building software. We're creating a reliable service that improves daily life and helps institutions better serve their communities.
          Our platform is designed to be accessible to all users regardless of their technical background.
        </p>
      </section>
    </div>
  );
}

export default About;
