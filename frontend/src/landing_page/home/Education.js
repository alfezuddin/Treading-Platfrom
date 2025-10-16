import React from "react";

const Education = () => {
  return (
    
    <section className="education py-5">
      <div className="container">
        <div className="row align-items-center">
          
          <div className="col-md-6 mb-4 text-center">
            <img
              src="media/images/education.svg"
              alt="Education"
              className="img-fluid"
              style={{ maxWidth: "70%" }}
            />
          </div>

          
          <div className="col-md-6 mb-4">
            <h1 className="mb-3 fs-2">Free and open market education</h1>
            <p>
              Varsity, the largest online stock market education book in the world
              covering everything from the basics to advanced trading.
            </p>
            
            <a href="#" className="text-decoration-none">
              Varsity <i className="fa-solid fa-arrow-right"></i>
            </a>

            <p className="mt-5">
              TradingQ&A, the most active trading and investment community in India
              for all your market related queries.
            </p>
            <a href="#" className="text-decoration-none">
              TradingQ&A <i className="fa-solid fa-arrow-right"></i>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
