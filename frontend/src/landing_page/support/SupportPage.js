import React from 'react';
import Hero from './Hero';
import CreateTicket from './CreateTicket';
import Footer from '../Footer';

function SupportPage() {
  return (
    <>
      
      <Hero />

      
      <section className="container py-5">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8">
            <CreateTicket />
          </div>
        </div>
      </section>

      
      <Footer />
    </>
  );
}

export default SupportPage;
