import React from 'react';
export default function Partners(){
  const names = ['BMW','VW','Standard Bank','Thomson Reuters','Netstar','Pernod Ricard','Distell','CSI','FNB'];
  return (
    <div className="card">
      <h3>Trusted by leading brands</h3>
      <div className="grid" style={{marginTop:12}}>
        {names.map((n,i)=>(<div key={i} className="lead-card" style={{textAlign:'center'}}>{n}</div>))}
      </div>
    </div>
  );
}
