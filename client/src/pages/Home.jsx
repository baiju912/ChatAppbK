import React from "react";

const Home = () => {
  return (
    <div className="bg-base-100 text-base-content">
      {/* HERO */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">
        <span className="badge badge-primary badge-outline mb-6">
          Modern • Secure • Fast
        </span>

        <h1 className="text-4xl md:text-6xl font-bold leading-tight max-w-4xl">
          Chat without noise. <br />
          Communicate with clarity.
        </h1>

        <p className="mt-6 text-lg text-base-content/70 max-w-2xl">
          A clean and modern chat platform designed for real conversations,
          privacy, and speed. No clutter. No distractions.
        </p>

        <div className="mt-10 flex gap-4 flex-wrap justify-center">
          <button className="btn btn-primary btn-lg">
            Get Started Free
          </button>
          <button className="btn btn-outline btn-lg">
            View Demo
          </button>
        </div>

        <p className="mt-6 text-sm text-base-content/50">
          Free forever • No credit card required
        </p>
      </section>

      {/* STATS */}
      <section className="bg-base-200 py-20">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="stat">
            <div className="stat-title">Active Users</div>
            <div className="stat-value text-primary">10K+</div>
          </div>
          <div className="stat">
            <div className="stat-title">Uptime</div>
            <div className="stat-value text-primary">99.9%</div>
          </div>
          <div className="stat">
            <div className="stat-title">Messages Sent</div>
            <div className="stat-value text-primary">50M+</div>
          </div>
          <div className="stat">
            <div className="stat-title">Countries</div>
            <div className="stat-value text-primary">120+</div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center">
            Built for meaningful conversations
          </h2>

          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Real-time Messaging",
                desc: "Instant message delivery with seamless sync across devices.",
              },
              {
                title: "Secure by Default",
                desc: "Your chats are protected using modern authentication standards.",
              },
              {
                title: "Minimal UI",
                desc: "Clean interface designed to reduce distractions.",
              },
              {
                title: "Offline Ready",
                desc: "Write messages offline and sync automatically when online.",
              },
              {
                title: "Smart Search",
                desc: "Find conversations and messages instantly.",
              },
              {
                title: "Cross Platform",
                desc: "Works smoothly across web and mobile.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="card bg-base-100 border hover:shadow-xl transition"
              >
                <div className="card-body">
                  <h3 className="card-title">{item.title}</h3>
                  <p className="text-base-content/70">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="bg-base-200 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center">
            Trusted by users worldwide
          </h2>

          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Amit Sharma",
                role: "Product Manager",
                review:
                  "Clean UI, super fast, and no unnecessary distractions. Love it.",
              },
              {
                name: "Neha Verma",
                role: "Startup Founder",
                review:
                  "Chatly feels modern and focused. Perfect for team communication.",
              },
              {
                name: "Rahul Mehta",
                role: "Software Engineer",
                review:
                  "Minimal, smooth, and reliable. Exactly how a chat app should be.",
              },
            ].map((user, i) => (
              <div key={i} className="card bg-base-100 shadow">
                <div className="card-body">
                  <p className="text-base-content/70 mb-4">
                    “{user.review}”
                  </p>
                  <div>
                    <h4 className="font-semibold">{user.name}</h4>
                    <p className="text-sm text-base-content/50">
                      {user.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 text-center px-6">
        <h2 className="text-4xl md:text-5xl font-bold">
          Start chatting the right way
        </h2>
        <p className="mt-6 text-lg text-base-content/70 max-w-xl mx-auto">
          Join thousands of users who trust Chatly for private, fast, and
          distraction-free communication.
        </p>

        <button className="btn btn-primary btn-lg mt-10">
          Create Free Account
        </button>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-8 text-base-content/50 text-sm">
        © {new Date().getFullYear()} Chatly. All rights reserved.
      </footer>
    </div>
  );
};

export default Home;