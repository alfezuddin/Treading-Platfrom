import React from "react";
import Menu from "./Menu";
import "./TopBar.css"; 

const TopBar = () => {
  return (
    <div className="topbar-container">
      
      <div className="indices-container">
        <div className="index-card nifty">
          <p className="index">NIFTY 50</p>
          <p className="index-points">{100.2}</p>
          <p className="percent">+0.5%</p>
        </div>
        <div className="index-card sensex">
          <p className="index">SENSEX</p>
          <p className="index-points">{100.2}</p>
          <p className="percent">+0.3%</p>
        </div>
      </div>

      
      <Menu />
    </div>
  );
};

export default TopBar;
