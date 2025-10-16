import React from "react";

const CreateTicket = () => {
  const topics = [
    "Online Account Opening",
    "Offline Account Opening",
    "Company, Partnership and HUF Account",
    "Opening",
    "NRI Account Opening",
    "Charges at Zerodha",
    "Zerodha IDFC FIRST Bank 3-in-1 Account",
    "Getting Started",
  ];

  return (
    <div className="container mt-5 mb-5">
      <div className="row justify-content-center">
        <div className="col-12 text-center mb-4">
          <h1 className="fs-2">
            To create a ticket, select a relevant topic
          </h1>
        </div>

        <div className="col-12 col-md-6">
          <h4 className="mb-3">
            <i className="fa fa-plus-circle me-2" aria-hidden="true"></i>
            Account Opening
          </h4>

          <ul className="list-unstyled">
            {topics.map((topic, idx) => (
              <li key={idx} className="mb-2">
                <a
                  href="#"
                  style={{ textDecoration: "none", lineHeight: "1.8" }}
                >
                  {topic}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CreateTicket;
