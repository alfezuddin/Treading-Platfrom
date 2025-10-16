import React from "react";

const Hero = () => {
  return (
    
    <section className="products-hero py-5 border-bottom">
      <div className="container text-center">
        <h1 className="mb-3">Zerodha Products</h1>
        <h3 className="text-muted mb-3 fs-4">
          Sleek, modern, and intuitive trading platforms
        </h3>
        <p className="mb-0">
          Check out our{" "}
          <a href="#" className="text-decoration-none">
            investment offerings <i className="fa-solid fa-arrow-right"></i>
          </a>
        </p>
      </div>
    </section>
  );
};

export default Hero;
