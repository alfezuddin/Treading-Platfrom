import React from "react";

const Team = () => {
  return (
    
    <section className="team py-5">
      <div className="container">
       
        <div className="row border-top">
          <div className="col text-center mt-5">
            <h1>People</h1>
          </div>
        </div>

       
        <div
          className="row text-muted pt-4"
          style={{ lineHeight: "1.8", fontSize: "1.2em" }}
        >
          
          <div className="col-md-6 text-center mb-4">
            <img
              src="media/images/alfez.png"
              alt="Alfez Uddin"
              className="rounded-circle mb-3"
              style={{ width: "50%" }}
            />
            <h4 className="mt-3">Alfez Uddin</h4>
            <h6>Founder, CEO</h6>
          </div>

         
          <div className="col-md-6 mb-4">
            <p>
              Nithin bootstrapped and founded Zerodha in 2010 to overcome the
              hurdles he faced during his decade long stint as a trader. Today,
              Zerodha has changed the landscape of the Indian broking industry.
            </p>

            <p>
              He is a member of the SEBI Secondary Market Advisory Committee
              (SMAC) and the Market Data Advisory Committee (MDAC).
            </p>

            <p>Playing basketball is his zen.</p>

            <p>
              Connect on{" "}
              <a href="#" className="text-decoration-none">Homepage</a> /{" "}
              <a href="#" className="text-decoration-none">TradingQnA</a> /{" "}
              <a href="#" className="text-decoration-none">Twitter</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
