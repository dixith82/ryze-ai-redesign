import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './Pages.css';

const DemoPage = () => {
  return (
    <div className="page">
      <Header />
      <main className="page-content">
        <div className="container">
          <h1>Book a Demo</h1>
          <p>Schedule a demo with our team.</p>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default DemoPage;