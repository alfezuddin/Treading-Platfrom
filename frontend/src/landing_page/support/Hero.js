import React from "react";

function Hero() {
  return (
    <section className="container-fluid bg-primary text-white py-5" id="supportHero">
      <div className="container">
        <div className="row">
          
          <div className="col-12 col-md-6 mb-4">
            <h4 className="mb-3">Support Portal</h4>
            <a href="#" className="text-white d-block mb-3">Track Tickets</a>

            <h1 className="fs-4 mb-3">
              Search for an answer or browse help topics to create a ticket
            </h1>
            <input
              type="text"
              placeholder="Eg. how do I activate F&O"
              className="form-control mb-3 rounded"
            />

            <div className="d-flex flex-column gap-2">
              <a href="#" className="text-white">Track account opening</a>
              <a href="#" className="text-white">Track segment activation</a>
              <a href="#" className="text-white">Intraday margins</a>
              <a href="#" className="text-white">Kite user manual</a>
            </div>
          </div>

          
          <div className="col-12 col-md-6">
            <h1 className="fs-4 mb-3">Featured</h1>
            <ol className="ps-3">
              <li>
                <a href="#" className="text-white">Current Takeovers and Delisting - January 2024</a>
              </li>
              <li>
                <a href="#" className="text-white">Latest Intraday leverages - MIS & CO</a>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
