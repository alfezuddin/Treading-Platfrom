import React from "react";

const Universe = () => {
  return (
    
    <section className="zerodha-universe py-5">
      <div className="container text-center">
        <h1 className="mb-3">The Zerodha Universe</h1>
        <p className="mb-5">
          Extend your trading and investment experience even further with our partner platforms
        </p>

        <div className="row justify-content-center">
         
          {[
            {
              img: "media/images/zerodhaFundhouse.png",
              width: "60%",
              desc: "Our asset management venture that is creating simple and transparent index funds to help you save for your goals."
            },
            {
              img: "media/images/sensibullLogo.svg",
              width: "70%",
              desc: "Options trading platform that lets you create strategies, analyze positions, and examine data points like open interest, FII/DII, and more."
            },
            {
              img: "media/images/goldenpiLogo.png",
              width: "50%",
              desc: "Investment research platform that offers detailed insights on stocks, sectors, supply chains, and more."
            },
            {
              img: "media/images/streakLogo.png",
              width: "50%",
              desc: "Systematic trading platform that allows you to create and backtest strategies without coding."
            },
            {
              img: "media/images/smallcaseLogo.png",
              width: "60%",
              desc: "Thematic investing platform that helps you invest in diversified baskets of stocks on ETFs."
            },
            {
              img: "media/images/dittoLogo.png",
              width: "40%",
              desc: "Personalized advice on life and health insurance. No spam and no mis-selling. Sign up for free."
            }
          ].map((partner, idx) => (
            <div key={idx} className="col-sm-6 col-md-4 mb-4 text-center">
              <img src={partner.img} alt="Partner Logo" style={{ width: partner.width }} className="img-fluid" />
              <p className="text-muted mt-3">{partner.desc}</p>
            </div>
          ))}
        </div>

        
        <button className="btn btn-primary fs-5 mt-4" style={{ width: "20%" }}>
          Signup Now
        </button>
      </div>
    </section>
  );
};

export default Universe;
