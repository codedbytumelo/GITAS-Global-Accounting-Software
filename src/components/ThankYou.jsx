import React, { useEffect } from 'react';
import { logEvent } from '../analytics';
export default function ThankYou(){
  useEffect(()=>{ logEvent('thank_you_page_view','Conversion','User reached thank-you page'); }, []);
  return (
    <div className="container" style={{padding:60,textAlign:'center'}}>
      <div className="card">
        <img src="/logo-global.png" alt="logo" style={{height:48,marginBottom:12}}/>
        <h2>Thank you!</h2>
        <p>Your message has been received. Our team will get back to you shortly.</p>
        <a className="btn" href="/">Back to home</a>
      </div>
    </div>
  );
}
