import React from 'react';
import { logEvent } from '../analytics';
export default function HeroSection(){
  return (
    <section className="card" style={{padding:28}}>
      <h1 style={{fontSize:28, margin:0}}>Smarter Accounting. Clearer Insights.</h1>
      <p className="small" style={{color:'#3730a3', fontWeight:600}}>Works like Sage Pastel & Sage 50cloud - a modern SaaS solution for SMMEs and corporates.</p>
      <p className="small">Global Innovations Accounting Software is designed to simplify financial management, automate compliance, and give your organisation the insights it needs to grow with confidence.</p>
      <div style={{marginTop:16}}>
        <a className="btn" href="https://globalinn-kmcby2.manus.space/financial-reports" target="_blank" rel="noreferrer">Access Software</a>
        <button className="btn" style={{marginLeft:12}} onClick={()=>{ logEvent('trial_started','Conversion','15-day trial'); window.location.href='https://globalinn-kmcby2.manus.space/financial-reports'; }}>Start Free Trial</button>
      </div>
    </section>
  );
}
