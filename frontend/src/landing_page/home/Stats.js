import React from "react";

const Stats = () => {
  return (
    
    <section className="stats py-5">
      <div className="container">
        <div className="row align-items-center">
          
          <div className="col-md-6 mb-4">
            <h1 className="fs-2 mb-4">Trust with confidence</h1>

            <h2 className="fs-4 mt-3">Customer-first always</h2>
            <p>
              That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores
              of equity investments, making us India’s largest broker;
              contributing to 15% of daily retail exchange volumes in India.
            </p>

            <h2 className="fs-4 mt-3">No spam or gimmicks</h2>
            <p>
              No gimmicks, spam, "gamification", or annoying push notifications.
              High quality apps that you use at your pace, the way you like. Our
              philosophies.
            </p>

            <h2 className="fs-4 mt-3">The Zerodha universe</h2>
            <p>
              Not just an app, but a whole ecosystem. Our investments in 30+
              fintech startups offer you tailored services specific to your needs.
            </p>

            <h2 className="fs-4 mt-3">Do better with money</h2>
            <p>
              With initiatives like Nudge and Kill Switch, we don't just
              facilitate transactions, but actively help you do better with your
              money.
            </p>
          </div>

          
          <div className="col-md-6 mb-4 text-center">
            <img
              src="media/images/ecosystem.png"
              alt="Ecosystem"
              className="img-fluid"
            />
            <div className="mt-3">
              
              <a href="#" className="mx-2 text-decoration-none d-block d-md-inline">
                Explore our products <i className="fa-solid fa-arrow-right"></i>
              </a>
              <a href="#" className="mx-2 text-decoration-none d-block d-md-inline">
                Try Kite demo <i className="fa-solid fa-arrow-right"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
