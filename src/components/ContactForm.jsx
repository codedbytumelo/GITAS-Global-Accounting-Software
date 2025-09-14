import React, { useState } from 'react';
import emailjs from 'emailjs-com';
import { toast } from 'react-toastify';
import { logEvent } from '../analytics';
import { useNavigate } from 'react-router-dom';

export default function ContactForm(){
  const [name,setName] = useState('');
  const [email,setEmail] = useState('');
  const [message,setMessage] = useState('');
  const navigate = useNavigate();

  const SERVICE_ID = 'YOUR_SERVICE_ID';
  const TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
  const AUTORESPONDER_TEMPLATE_ID = 'YOUR_AUTORESPONDER_TEMPLATE_ID';
  const PUBLIC_KEY = 'YOUR_PUBLIC_KEY';

  const validate = ()=>{
    if(!name.trim()||!email.trim()||!message.trim()) { toast.error('Please complete all fields'); return false; }
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { toast.error('Please enter a valid email'); return false; }
    return true;
  };

  const handleSubmit = (e)=>{
    e.preventDefault();
    if(!validate()) return;
    const formData = { from_name: name, from_email: email, message: message, to_email: 'info@globalInnoAccsoftware.com' };
    toast.info('Sending...');
    emailjs.send(SERVICE_ID, TEMPLATE_ID, formData, PUBLIC_KEY)
      .then(()=>{
        logEvent('contact_form_submitted','Engagement','User submitted contact form');
        toast.success('Message sent successfully!');
        // auto-responder to user
        emailjs.send(SERVICE_ID, AUTORESPONDER_TEMPLATE_ID, formData, PUBLIC_KEY);
        setTimeout(()=>{ navigate('/thank-you'); }, 2000);
      }).catch(()=>{
        toast.error('Failed to send. Please try again.');
      });
  };

  return (
    <div className="card" style={{maxWidth:680}}>
      <form onSubmit={handleSubmit}>
        <label className="small">Name<input value={name} onChange={e=>setName(e.target.value)} style={{width:'100%',padding:10,borderRadius:8,marginTop:6}}/></label>
        <label className="small" style={{marginTop:12}}>Email<input value={email} onChange={e=>setEmail(e.target.value)} style={{width:'100%',padding:10,borderRadius:8,marginTop:6}}/></label>
        <label className="small" style={{marginTop:12}}>Message<textarea value={message} onChange={e=>setMessage(e.target.value)} style={{width:'100%',padding:10,borderRadius:8,marginTop:6}} rows={6}/></label>
        <div style={{marginTop:12}}>
          <button className="btn" type="submit">Send message</button>
        </div>
      </form>
    </div>
  );
}
