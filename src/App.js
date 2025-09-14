import React, {useEffect} from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { initGA, logPageView } from './analytics';
import Home from './pages/Home';
import About from './pages/About';
import ThankYou from './components/ThankYou';

const GA_ID = 'G-XXXXXXXXXX'; // replace with your GA4 Measurement ID

export default function App(){
  const location = useLocation();
  useEffect(()=>{ initGA(GA_ID); }, []);
  useEffect(()=>{ logPageView(location.pathname + location.search); }, [location]);
  return (
    <div>
      <header className="container header">
        <div className="logo">
          <Link to="/"><img src="/logo-global.png" alt="GITAS" style={{height:48}}/></Link>
          <div>
            <div style={{fontWeight:700}}>GITAS</div>
            <div className="small">Global Innovations Technology & Accounting Solutions</div>
          </div>
        </div>
        <nav>
          <Link to="/features" className="small" style={{marginRight:12}}>Features</Link>
          <Link to="/pricing" className="small" style={{marginRight:12}}>Pricing</Link>
          <Link to="/about" className="small" style={{marginRight:12}}>About Us</Link>
          <Link to="/contact" className="small">Contact</Link>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/about" element={<About/>} />
          <Route path="/thank-you" element={<ThankYou/>} />
          <Route path="*" element={<Home/>} />
        </Routes>
      </main>

      <footer className="footer">
        <div className="container" style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:20}}>
          <div style={{display:'flex',alignItems:'center',gap:12}}>
            <img src="/logo-global.png" alt="logo" style={{height:40}}/>
            <div style={{fontSize:14}}>Innovative SaaS accounting solutions for SMMEs and Corporates</div>
          </div>
          <div style={{display:'flex',gap:18}}>
            <div className="small">
              345 Rivonia Road, 2nd Floor, Sandton, Johannesburg, Gauteng
            </div>
            <div className="small">
              <a href="mailto:info@globalInnoAccsoftware.com">info@globalInnoAccsoftware.com</a>
            </div>
            <div style={{display:'flex',gap:8,alignItems:'center'}}>
              <a href="#" title="LinkedIn"><img src="/logo-global.png" alt="ln" style={{height:20}}/></a>
              <a href="#" title="Twitter"><img src="/logo-global.png" alt="tw" style={{height:20}}/></a>
              <a href="#" title="Facebook"><img src="/logo-global.png" alt="fb" style={{height:20}}/></a>
            </div>
          </div>
        </div>
      </footer>
      <ToastContainer position="top-center" autoClose={3000} />
    </div>
  );
}
