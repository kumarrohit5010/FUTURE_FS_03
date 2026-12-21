function About() {
  return (
    <main className="page-container">
      <section className="page-heading">
        <span className="eyebrow">ABOUT US</span>
        <h1>Our Story, Your Happy Place</h1>
        <p>
          We believe good coffee brings people together.
          Cozy Cup is designed to make every visit special.
        </p>
      </section>

      <section className="about-preview">
        <img
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=900"
          alt="Cafe interior"
        />

        <div>
          <h2>Our Philosophy</h2>
          <p>
            We focus on quality ingredients, friendly service,
            and an atmosphere where everyone feels welcome.
          </p>
          <p>
            Whether you are meeting friends, studying, or simply
            enjoying a quiet coffee, there is a place for you here.
          </p>
        </div>
      </section>
    </main>
  );
}

export default About;