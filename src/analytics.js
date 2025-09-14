// src/analytics.js
import ReactGA from "react-ga4";

export const initGA = (id) => {
  if (!id) return;
  ReactGA.initialize(id);
};

export const logPageView = (path) => {
  try { ReactGA.send({ hitType: 'pageview', page: path }); } catch(e) {}
};

export const logEvent = (action, category, label) => {
  try { ReactGA.event({ action, category, label }); } catch(e) {}
};
