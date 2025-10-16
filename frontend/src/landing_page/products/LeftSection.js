import React from "react";

const LeftSection = ({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) => {
  return (
    
    <section className="product-left-section py-5">
      <div className="container">
        <div className="row align-items-center">
          
          <div className="col-md-5 text-center mb-4 mb-md-0">
            <img src={imageURL} alt={productName} className="img-fluid" />
          </div>

         
          <div className="col-md-7">
            <h1>{productName}</h1>
            <p>{productDescription}</p>

            
            <div className="d-flex flex-column flex-md-row gap-3 mt-3">
              <a href={tryDemo} className="btn btn-primary">
                Try Demo
              </a>
              <a href={learnMore} className="btn btn-outline-primary">
                Learn More
              </a>
            </div>

            
            <div className="mt-3 d-flex flex-column flex-md-row gap-3">
              <a href={googlePlay}>
                <img src="media/images/googlePlayBadge.svg" alt="Google Play" className="img-fluid" />
              </a>
              <a href={appStore}>
                <img src="media/images/appstoreBadge.svg" alt="App Store" className="img-fluid" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeftSection;
