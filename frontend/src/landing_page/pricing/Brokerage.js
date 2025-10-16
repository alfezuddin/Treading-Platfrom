import React from "react";

const Brokerage = () => {
  return (
    
    <section className="brokerage py-5 border-top">
      <div className="container">
        <div className="row text-center text-md-start align-items-start">
          
          <div className="col-md-8 mb-4">
            <a href="#" className="text-decoration-none">
              <h3 className="fs-5">Brokerage calculator</h3>
            </a>

            <ul
              className="text-muted"
              style={{ lineHeight: "2", fontSize: "0.9rem", textAlign: "left" }}
            >
              <li>
                Call & Trade and RMS auto-squareoff: Additional charges of ₹50 +
                GST per order.
              </li>
              <li>Digital contract notes will be sent via e-mail.</li>
              <li>
                Physical copies of contract notes, if required, shall be charged
                ₹20 per contract note. Courier charges apply.
              </li>
              <li>
                For NRI account (non-PIS), 0.5% or ₹100 per executed order for
                equity (whichever is lower).
              </li>
              <li>
                For NRI account (PIS), 0.5% or ₹200 per executed order for equity
                (whichever is lower).
              </li>
              <li>
                If the account is in debit balance, any order placed will be
                charged ₹40 per executed order instead of ₹20 per executed order.
              </li>
            </ul>
          </div>

          
          <div className="col-md-4 mb-4 text-center text-md-start">
            <a href="#" className="text-decoration-none">
              <h3 className="fs-5">List of charges</h3>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Brokerage;
