import React from 'react';
import { logEvent } from '../analytics';
export default function Pricing(){
  return (
    <div>
      <h2>Pricing Plans</h2>
      <div className="grid" style={{marginTop:12}}>
        <div className="card">
          <h3>Starter - R499/mo</h3>
          <div className="small">Best for SMMEs - 15-day free trial</div>
          <ul className="small"><li>Financial Reporting</li><li>Inventory</li><li>VAT & Tax</li></ul>
          <button className="btn" onClick={()=>{ logEvent('plan_selected','Conversion','Starter'); window.location.href='https://globalinn-kmcby2.manus.space/financial-reports'; }}>Start Trial</button>
        </div>
        <div className="card">
          <h3>Business - R999/mo</h3>
          <div className="small">Growing companies - 15-day free trial</div>
          <ul className="small"><li>Everything in Starter</li><li>Multi-Currency</li><li>Payroll & PAYE</li></ul>
          <button className="btn" onClick={()=>{ logEvent('plan_selected','Conversion','Business'); window.location.href='https://globalinn-kmcby2.manus.space/financial-reports'; }}>Start Trial</button>
        </div>
        <div className="card">
          <h3>Enterprise - Custom Pricing</h3>
          <div className="small">Large corporates</div>
          <ul className="small"><li>ERP Integration</li><li>POS</li><li>Dedicated Support</li></ul>
          <button className="btn" onClick={()=>{ logEvent('plan_selected','Conversion','Enterprise'); window.location.href='https://globalinn-kmcby2.manus.space/financial-reports'; }}>Contact Us</button>
        </div>
      </div>
    </div>
  );
}
