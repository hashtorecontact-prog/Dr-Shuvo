import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { siteConfig } from './config/siteConfig';
import './index.css';

// Load Google Analytics 4 only when VITE_GA_MEASUREMENT_ID is configured
const gaId = siteConfig.seo.gaMeasurementId.trim();
if (gaId && typeof document !== 'undefined') {
  const gaScript = document.createElement('script');
  gaScript.async = true;
  gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
  document.head.appendChild(gaScript);

  const inlineScript = document.createElement('script');
  inlineScript.text = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config',${JSON.stringify(gaId)});`;
  document.head.appendChild(inlineScript);
}

createRoot(document.getElementById('root')!).render(<App />);
