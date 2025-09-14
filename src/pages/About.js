import React from 'react';

export default function About(){
  return (
    <div className="container">
      <section className="card">
        <h1>About Us</h1>
        <p className="small">Empowering businesses with innovative accounting solutions.</p>
      </section>

      <section style={{marginTop:20}} className="card">
        <h2>Company Overview</h2>
        <p className="small">GITAS (Global Innovations Technology & Accounting Solutions) provides cloud-based accounting and ERP software designed for both SMMEs and large corporates.</p>
      </section>

      <section style={{marginTop:20}}>
        <h2>Leadership Team</h2>
        <div className="grid" style={{marginTop:12}}>
          <div className="lead-card">
            <h3>Xolani Zimba — CEO</h3>
            <p className="small">15+ years experience in finance and leadership.</p>
          </div>
          <div className="lead-card">
            <h3>Thuso Lihihi — CIO</h3>
            <p className="small">Expert in IT strategy and innovation.</p>
          </div>
          <div className="lead-card">
            <h3>Sibusiso Dlamini — CTO</h3>
            <p className="small">Driving technology solutions and infrastructure.</p>
          </div>
          <div className="lead-card">
            <h3>Diketso Phiri — Tax & Advisory Director</h3>
            <p className="small">Specialist in taxation and business advisory.</p>
          </div>
          <div className="lead-card">
            <h3>Tumelo — Project Manager</h3>
            <p className="small">Focused on delivery and client success.</p>
          </div>
        </div>
      </section>

      <section style={{marginTop:20}} className="card">
        <h2>Our Values</h2>
        <ul className="small">
          <li>Integrity</li>
          <li>Innovation</li>
          <li>Client Success</li>
          <li>Continuous Improvement</li>
        </ul>
      </section>
    </div>
  );
}
