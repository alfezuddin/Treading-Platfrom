import React from "react";

const RightSection = ({ imageURL, productName, productDescription, learnMore }) => {
  return (
    
    <section className="product-right-section py-5">
      <div className="container">
        <div className="row align-items-center">
          
          
          <div className="col-md-6 mb-4 mb-md-0">
            <h1>{productName}</h1>
            <p>{productDescription}</p>
            
            <div className="mt-3">
              <a href={learnMore} className="btn btn-outline-primary">
                Learn More
              </a>
            </div>
          </div>

          
          <div className="col-md-6 text-center">
            <img src={imageURL} alt={productName} className="img-fluid" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default RightSection;
