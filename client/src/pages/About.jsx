import React from "react";

const About = () => {
  return (
    <div className="bg-base-100 text-base-content">
      {/* HERO */}
      <section className="py-24 text-center px-6">
        <span className="badge badge-primary badge-outline mb-6">
          About Chatly
        </span>

        <h1 className="text-4xl md:text-6xl font-bold max-w-4xl mx-auto">
          Built to make communication simple, <br /> fast, and human
        </h1>

        <p className="mt-6 text-lg text-base-content/70 max-w-2xl mx-auto">
          Chatly is a modern messaging platform focused on clarity, privacy, and
          meaningful conversations — without the clutter of traditional chat
          tools.
        </p>
      </section>

      {/* STORY */}
      <section className="bg-base-200 py-24">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-6">Our Story</h2>
          <p className="text-base-content/70 leading-relaxed">
            Chatly started as a simple idea: chat apps should help people talk,
            not distract them. Over time, modern messaging tools became crowded
            with unnecessary features, noise, and complexity.
            <br /><br />
            We built Chatly to focus on what truly matters — fast messaging,
            clean design, and secure conversations. Every feature is intentional,
            every interaction is designed to feel effortless.
          </p>
        </div>
      </section>

      {/* VALUES */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center">
            What we believe in
          </h2>

          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Simplicity",
                desc: "We believe great products are easy to use and easy to understand.",
              },
              {
                title: "Privacy First",
                desc: "Your conversations belong to you. Security is never an afterthought.",
              },
              {
                title: "Performance",
                desc: "Speed matters. Messages should feel instant and reliable.",
              },
            ].map((value, i) => (
              <div key={i} className="card bg-base-100 border">
                <div className="card-body">
                  <h3 className="card-title">{value.title}</h3>
                  <p className="text-base-content/70">{value.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <section className="bg-base-200 py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold">
            Built with modern technology
          </h2>

          <p className="mt-4 text-base-content/70 max-w-xl mx-auto">
            Chatly is engineered using modern, scalable technologies to ensure
            performance, reliability, and future growth.
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <span className="badge badge-lg">React</span>
            <span className="badge badge-lg">Node.js</span>
            <span className="badge badge-lg">TypeScript</span>
            <span className="badge badge-lg">MongoDB</span>
            <span className="badge badge-lg">WebSockets</span>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center px-6">
        <h2 className="text-4xl md:text-5xl font-bold">
          Join the future of messaging
        </h2>
        <p className="mt-6 text-lg text-base-content/70 max-w-xl mx-auto">
          Whether you’re chatting with friends or collaborating with a team,
          Chatly is built to make conversations effortless.
        </p>

        <button className="btn btn-primary btn-lg mt-10">
          Get Started Free
        </button>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-8 text-sm text-base-content/50">
        © {new Date().getFullYear()} Chatly. All rights reserved.
      </footer>
    </div>
  );
};

export default About;