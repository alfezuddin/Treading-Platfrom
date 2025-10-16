import React from "react";
import "./Summary.css"; 
const Summary = () => {
  return (
    <div className="summary-container">
      
      <div className="summary-username">
        <h6>Hi, User!</h6>
        <hr className="divider" />
      </div>

      
      <div className="summary-section card">
        <span className="section-title">
          <p>Equity</p>
        </span>

        <div className="section-data">
          <div className="first">
            <h3>3.74k</h3>
            <p>Margin available</p>
          </div>

          <div className="second">
            <p>
              Margins used <span>0</span>
            </p>
            <p>
              Opening balance <span>3.74k</span>
            </p>
          </div>
        </div>
      </div>

      
      <div className="summary-section card">
        <span className="section-title">
          <p>Holdings (13)</p>
        </span>

        <div className="section-data">
          <div className="first">
            <h3 className="profit">
              1.55k <small>+5.20%</small>
            </h3>
            <p>P&L</p>
          </div>

          <div className="second">
            <p>
              Current Value <span>31.43k</span>
            </p>
            <p>
              Investment <span>29.88k</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Summary;
