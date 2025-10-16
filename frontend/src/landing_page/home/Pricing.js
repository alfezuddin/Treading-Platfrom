import React from "react";

const Pricing = () => {
  return (
    
    <section className="pricing py-5">
      <div className="container">
        <div className="row align-items-start">
          
          <div className="col-lg-4 mb-4">
            <h1 className="mb-3">Unbeatable Pricing</h1>
            <p>
              We pioneered the concept of discount broking and price
              transparency in India. Flat fees and no hidden charges.
            </p>
            <a href="#" className="text-decoration-none">
              See Pricing <i className="fa-solid fa-arrow-right"></i>
            </a>
          </div>

          <div className="col-lg-8">
            <div className="row text-center">
              <div className="col-md-6 mb-4 p-3 border rounded">
                <h1 className="mb-3">
                  <i className="fa-solid fa-indian-rupee-sign"></i>0
                </h1>
                <p>
                  Free equity delivery and
                  <br />
                  direct mutual funds
                </p>
              </div>

              <div className="col-md-6 mb-4 p-3 border rounded">
                <h1 className="mb-3">
                  <i className="fa-solid fa-indian-rupee-sign"></i>20
                </h1>
                <p>Intraday and F&O</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
