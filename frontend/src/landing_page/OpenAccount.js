import React from "react";

function OpenAccount() {
  return (
    <section className="container py-5">
      <div className="row justify-content-center text-center">
        <div className="col-lg-6 col-md-8 col-12">
          <h1 className="mt-5">Open a Zerodha account</h1>
          <p className="mb-4">
            Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and F&O trades.
          </p>
          <button
            className="btn btn-primary btn-lg"
            style={{ minWidth: "200px" }}
          >
            Sign up for Free
          </button>
        </div>
      </div>
    </section>
  );
}

export default OpenAccount;
