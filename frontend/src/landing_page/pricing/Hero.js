import React from "react";

const Hero = () => {
  return (
    <section className="pricing-hero py-5">
      <div className="container text-center">
        
        <div className="row mb-5">
          <div className="col">
            <h1>Pricing</h1>
            <h3 className="text-muted mt-2 fs-5">
              List of all charges and taxes
            </h3>
          </div>
        </div>

        
        <div className="row">
          <div className="col-md-4 mb-4 text-center">
            <img
              src="media/images/pricingEquity.svg"
              alt="Free equity delivery"
              className="img-fluid mb-3"
            />
            <h3 className="fs-3 mb-2">Free equity delivery</h3>
            <p className="text-muted">
              All equity delivery investments (NSE, BSE), are absolutely free —
              ₹ 0 brokerage.
            </p>
          </div>

          <div className="col-md-4 mb-4 text-center">
            <img
              src="media/images/intradayTrades.svg"
              alt="Intraday and F&O trades"
              className="img-fluid mb-3"
            />
            <h3 className="fs-3 mb-2">Intraday and F&O trades</h3>
            <p className="text-muted">
              Flat ₹ 20 or 0.03% (whichever is lower) per executed order on
              intraday trades across equity, currency, and commodity trades.
              Flat ₹20 on all option trades.
            </p>
          </div>

          <div className="col-md-4 mb-4 text-center">
            <img
              src="media/images/pricingEquity.svg"
              alt="Free direct MF"
              className="img-fluid mb-3"
            />
            <h3 className="fs-3 mb-2">Free direct MF</h3>
            <p className="text-muted">
              All direct mutual fund investments are absolutely free — ₹ 0
              commissions & DP charges.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
