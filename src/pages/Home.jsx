import "../Home.css"
import React from "react";
import { Link } from "react-router-dom";
import { FaSolarPanel } from "react-icons/fa";
import { MdEngineering } from "react-icons/md";
import { IoIosConstruct } from "react-icons/io";


const Home = () => {
  return (
    <>
      {/* HERO / CAROUSEL */}
      <div
        id="heroCarousel"
        className="carousel slide"
        data-bs-ride="carousel"
        data-bs-interval="2000"
      >
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img
              src="https://www.adanisolar.com/-/media/Project/AdaniSolar/Why-Solar/why-solar.jpg"
              className="d-block w-100"
              alt="solar banner"
            />
            <div className="carousel-caption d-md-block hero-caption">
              <h1>Empowering Tomorrow with Clean Energy</h1>
              <p>
                Delivering world-class solar systems and infrastructure
                solutions for a sustainable future.
              </p>
              <Link to="/products" className="btn btn-primary mt-3">
                Explore Products
              </Link>
            </div>
          </div>

          <div className="carousel-item">
            <img
              src="/images/visionbackground1.png"
              className="d-block w-100"
              alt="solar field"
            />{" "}
            <div className="carousel-caption d-md-block hero-caption">
              <h1>Integrated Solar Manufacturing</h1>
              <p>
                From polysilicon to modules — high-quality manufacturing and
                reliability.
              </p>
            </div>
          </div>

          <div className="carousel-item">
            <img
              src="https://www.pv-magazine-india.com/wp-content/uploads/sites/8/2021/10/Emmvee-solar-manufacturing-1200x562.png"
              className="d-block w-100"
              alt="solar panel"
            />{" "}
            <div className="carousel-caption d-md-block hero-caption">
              <h1>Engineering & Construction Excellence</h1>
              <p>
                Robust infrastructure delivery backed by technical expertise.
              </p>
            </div>
          </div>
        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>

      {/* ABOUT */}
      <section className="section">
        <div className="container-sm">
          <h2 className="section-title">Who We Are</h2>
          <p
            style={{
              maxWidth: 900,
              margin: "0 auto",
              textAlign: "center",
              color: "#334155",
              lineHeight: 1.7,
            }}
          >
            We are a leading provider of advanced solar energy systems and
            infrastructure development solutions. Combining engineering
            excellence, manufacturing scale and deep domain expertise, we
            deliver projects that create sustainable value for customers and
            communities.
          </p>
        </div>
      </section>

      {/* SOLAR SOLUTIONS */}
      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container-sm">
          <h2 className="section-title">Our Solar Energy Solutions</h2>
          <div className="image-grid">
            <img
              src="https://terrapass.com/wp-content/uploads/2023/04/solar-solutions-with-house-panels.jpg"
              alt="solar panels"
            />
            <img
              src="https://bluebirdsolar.com/cdn/shop/articles/solar-systm-instllation-cost_b6186e7d-5879-4dcb-a5de-e7e7dbc818fa_1000x.jpg?v=1741857319"
              alt="installation"
            />
            <img src="https://solarimpulse.com/files/solutionrewrites/thumb_image/2022-04-05-143128/headerimage.jpg" />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section">
        <div className="container-sm">
          <h2 className="section-title">Why Choose Us</h2>
          <div className="feature-grid" style={{ marginTop: 20 }}>
            <div className="feature-card card-surface p-4">
              <div className="d-flex justify-content-center">
                <FaSolarPanel className="fs-1" />
              </div>
              <h4 className="mt-3">High Efficiency Panels</h4>
              <p>
                Advanced modules with superior performance and long-term
                reliability.
              </p>
            </div>
            <div className="feature-card card-surface p-4">
              <div className="d-flex justify-content-center">
                <MdEngineering className="fs-1" />
              </div>

              <h4 className="mt-3">Expert Engineering</h4>
              <p>
                End-to-end engineering, procurement and construction expertise.
              </p>
            </div>
            <div className="feature-card card-surface p-4">
              <div className="d-flex justify-content-center">
                <IoIosConstruct className="fs-1" />
              </div>

              <h4 className="mt-3">Sustainable Approach</h4>
              <p>
                Focus on sustainability across manufacturing, design and
                delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONSTRUCTION */}
      <section className="section">
        <div className="container-sm">
          <h2 className="section-title">Construction & Infrastructure</h2>
          <div className="image-grid">
            <img
              src="https://media.istockphoto.com/id/1412146388/photo/wide-shot-of-solar-panel-production-line-with-robot-arms-at-modern-bright-factory-solar.jpg?s=612x612&w=0&k=20&c=-WpLrqwYetCtBoF7nTkDz5ucXK-XZ6BLCtc3JhSLKT0="
              alt="construction"
            />
            <img
              src="https://smartasset.com/wp-content/uploads/sites/2/2023/08/two-engineers-installing-solar-panels-on-roof.jpg_s1024x1024wisk20cmskLiEze3fWKilJamAiSM5imZnX1MjhZ9V4q7TJTAVI.jpg"
              alt="construction"
            />
            <img
              src="https://www.jingsun-power.com/uploads/39551/info/p2024081509361451554.jpeg"
              alt="construction"
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="cta-section"
        style={{ padding: "40px 18px", marginTop: 30 }}
      >
        <div
          className="container-sm card-surface p-5"
          style={{ textAlign: "center" }}
        >
          <h3 style={{ color: "var(--brand-blue)" }}>
            Power Your Future With Clean Energy
          </h3>
          <p style={{ maxWidth: 800, margin: "10px auto", color: "#475569" }}>
            Contact our team to explore tailored solar & infrastructure
            solutions for your project.
          </p>
          <div style={{ marginTop: 16 }}>
            <Link to="/contact" className="btn btn-primary me-2">
              Contact Us
            </Link>
            <Link to="/products" className="btn btn-outline-secondary">
              View Products
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
