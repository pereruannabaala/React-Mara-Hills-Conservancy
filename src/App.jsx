import React from "react"
import { motion } from "framer-motion"
import heroImage from "./assets/mara-hills.jpg"
import "./App.css"

export default function LEMOOnePager() {
  return (
    <div className="app">
      {/* HERO */}
      <section className="hero">
        <div
          className="hero-bg"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-text"
          >
            <p className="hero-subtitle">
              Mara Hills Conservancies — A Regeneration Story
            </p>
            <h1 className="hero-title">LEMO Foundation CLBG</h1>
            <p className="hero-description">
              A community-rooted conservation and livelihoods initiative in the
              northern Maasai Mara, Kenya.
            </p>
          </motion.div>
        </div>
        <div className="hero-bottom" />
      </section>

      {/* CONTENT */}
      <main className="main">
        <div className="card">
          <div className="card-ribbon" />
          <div className="content-grid">
            <div className="main-content">
              {/* Organizational Summary */}
              <section>
                <h2 className="section-title">Organizational Summary</h2>
                <p>
                  LEMO Foundation CLBG works with Maasai communities and partners
                  to regenerate landscapes, conserve wildlife, and improve
                  livelihoods across the northern Mara Hills.
                </p>
              </section>

              {/* Vision & Mission */}
              <section>
                <h2 className="section-title">Vision & Mission</h2>
                <p>
                  To secure thriving ecosystems and communities in the Mara Hills
                  landscape, driven by local leadership and stewardship.
                </p>
              </section>

              {/* Approach */}
              <section>
                <h2 className="section-title">Our Approach</h2>
                <ul>
                  <li>Community-led conservation</li>
                  <li>Regenerative grazing and land management</li>
                  <li>Education and capacity building</li>
                  <li>Partnerships for impact</li>
                </ul>
              </section>

              {/* Model */}
              <section>
                <h2 className="section-title">Our Model</h2>
                <p>
                  We blend traditional knowledge and modern conservation science
                  to co-create solutions with local communities, building a
                  self-sustaining model for people and nature.
                </p>
              </section>

              {/* CEO */}
              <section>
                <h2 className="section-title">CEO Message</h2>
                <blockquote>
                  "Our commitment is to empower Maasai communities as stewards of
                  their land while restoring ecosystems for future generations."
                </blockquote>
              </section>
            </div>

            {/* Sidebar */}
            <aside className="sidebar">
              <section>
                <h2 className="section-title">Objectives</h2>
                <ul>
                  <li>Restore 200,000+ acres of degraded land</li>
                  <li>Support 3,000+ local households</li>
                  <li>Conserve key wildlife corridors</li>
                </ul>
              </section>

              <section>
                <h2 className="section-title">Contact</h2>
                <p>
                  Email: <a href="mailto:info@lemofoundation.org">info@lemofoundation.org</a>
                </p>
                <p className="footer-text">
                  Website:{" "}
                  <a
                    href="https://www.lemofoundation.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-amber-300 transition-colors"
                  >
                    www.lemofoundation.org
                  </a>
                </p>
              </section>
            </aside>
          </div>
        </div>

            {/* FOOTER */}
      <footer className="footer">
        <div className="footer-container">
          <h2 className="footer-title">Together for Mara Hills</h2>
          <p className="footer-text">
            By protecting wildlife corridors, restoring degraded lands, and
            creating sustainable livelihoods,{" "}
            <span className="font-semibold">LEMO Foundation CLBG</span> and its
            partners are building a legacy of regeneration for future
            generations.
          </p>
          <div className="footer-links">
            <a href="#" className="footer-link">Learn More</a>
            <a href="#" className="footer-link">Partner With Us</a>
          </div>
          <div className="footer-copy">
            © {new Date().getFullYear()} LEMO Foundation CLBG · All Rights
            Reserved
          </div>
        </div>
      </footer>

      </main>
    </div>
  );
}
