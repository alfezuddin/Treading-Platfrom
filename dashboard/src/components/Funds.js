import React from "react";
import { Link } from "react-router-dom";
import "./Funds.css"; 

const Funds = () => {
  return (
    <div className="container my-4 funds-container">
      <h1>This page is not apply functionaly</h1>

      
      <div className="funds-action">
        <p>Instant, zero-cost fund transfers with UPI</p>
        <div className="d-flex gap-2">
          <Link className="btn btn-success">Add funds</Link>
          <Link className="btn btn-primary">Withdraw</Link>
        </div>
      </div>

      
      <div className="row g-4 funds-row">

       
        <div className="col-12 col-md-6">
          <div className="card">
            <h5 className="mb-3">Equity</h5>

            <div className="d-flex justify-content-between py-1 border-bottom">
              <span>Available margin</span>
              <span className="fw-bold text-success">4,043.10</span>
            </div>
            <div className="d-flex justify-content-between py-1 border-bottom">
              <span>Used margin</span>
              <span className="fw-bold text-danger">3,757.30</span>
            </div>
            <div className="d-flex justify-content-between py-1 border-bottom">
              <span>Available cash</span>
              <span className="fw-bold">4,043.10</span>
            </div>

            <div className="my-2 border-top"></div>

            <div className="d-flex justify-content-between py-1">
              <span>Opening Balance</span>
              <span>4,043.10</span>
            </div>
            <div className="d-flex justify-content-between py-1">
              <span>Payin</span>
              <span>4,064.00</span>
            </div>
            <div className="d-flex justify-content-between py-1">
              <span>SPAN</span>
              <span>0.00</span>
            </div>
            <div className="d-flex justify-content-between py-1">
              <span>Delivery margin</span>
              <span>0.00</span>
            </div>
            <div className="d-flex justify-content-between py-1">
              <span>Exposure</span>
              <span>0.00</span>
            </div>
            <div className="d-flex justify-content-between py-1">
              <span>Options premium</span>
              <span>0.00</span>
            </div>

            <div className="my-2 border-top"></div>

            <div className="d-flex justify-content-between py-1">
              <span>Collateral (Liquid funds)</span>
              <span>0.00</span>
            </div>
            <div className="d-flex justify-content-between py-1">
              <span>Collateral (Equity)</span>
              <span>0.00</span>
            </div>
            <div className="d-flex justify-content-between py-1">
              <span>Total Collateral</span>
              <span>0.00</span>
            </div>
          </div>
        </div>

        {/* Commodity Column */}
        <div className="col-12 col-md-6">
          <div className="card text-center">
            <p className="mb-3">You don't have a commodity account</p>
            <Link className="btn btn-primary">Open Account</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Funds;
