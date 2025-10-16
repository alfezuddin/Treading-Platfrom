import React from "react";

const Awards = () => {
  return (
    
    <section className="awards py-5">
      <div className="container">
        <div className="row align-items-center">
          
          <div className="col-md-6 mb-4 text-center">
            <img
              src="media/images/largestBroker.svg"
              alt="Largest Broker"
              className="img-fluid"
            />
          </div>

          
          <div className="col-md-6 mb-4">
            <h1>Largest stock broker in India</h1>
            <p className="mb-4">
              2+ million Zerodha clients contribute to over 15% of all retail
              order volumes in India daily by trading and investing in:
            </p>

            <div className="row mb-4">
              
              <div className="col-6">
                <ul>
                  <li>Future and Options</li>
                  <li>Commodity derivatives</li>
                  <li>Currency derivatives</li>
                </ul>
              </div>

              
              <div className="col-6">
                <ul>
                  <li>Stock & IPOs</li>
                  <li>Direct mutual funds</li>
                  <li>Bonds and Govt. Securities</li>
                </ul>
              </div>
            </div>

            
            <div className="text-center">
              <img
                src="media/images/pressLogos.png"
                alt="Press Logos"
                className="img-fluid"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Awards;
