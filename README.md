GITAS Website - Ready to deploy React project

What's included:
- Full React app with Home, About, Pricing, Contact, Thank You pages
- Contact form pre-configured for EmailJS (placeholders in src/components/ContactForm.jsx)
- Auto-responder support via EmailJS (placeholders)
- Google Analytics (GA4) integration (replace G-XXXXXXXXXX in src/App.js)
- Conversion events wired (contact_form_submitted, trial_started, plan_selected, thank_you_page_view)
- react-toastify for user toast notifications on form actions
- demo-dashboard image and favicon

Quick local run:
1. npm install
2. npm start

EmailJS setup:
- Create account at https://www.emailjs.com/
- Create a service and email templates (main template + auto-responder template)
- Replace SERVICE_ID, TEMPLATE_ID, AUTORESPONDER_TEMPLATE_ID, PUBLIC_KEY in src/components/ContactForm.jsx

Google Analytics:
- Create GA4 property and get Measurement ID (G-...)
- Replace G-XXXXXXXXXX in src/App.js with your GA4 Measurement ID

Deploy:
- Push to GitHub and connect to Vercel (recommended) or deploy to Netlify.
- DNS: point www.globalInnoAccsoftware.com to Vercel as per earlier instructions.