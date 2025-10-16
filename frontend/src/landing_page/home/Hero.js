import React from "react";

const Hero = () => {
  return (
    
    <section className="hero py-5">
      <div className="container">
        
        <div className="row justify-content-center text-center">
          
          <div className="col-12 mb-4">
            <img
              src="media/images/homeHero.png"
              alt="Hero image"
              className="img-fluid"
            />
          </div>

          
          <div className="col-12">
            <h1 className="mt-3">Invest in everything</h1>
            <p>
              Online platform to invest in stocks, derivatives, mutual funds, ETFs,
              bonds, and more.
            </p>
            
            <button
              className="btn btn-primary fs-5 px-4 py-2 mt-3"
              style={{ minWidth: "200px" }}
            >
              Sign up for Free
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
