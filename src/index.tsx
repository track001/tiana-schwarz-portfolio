import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// Strip marketing campaign parameters without disturbing routes or other query values.
const cleanUrl = new URL(window.location.href);
const trackingKeys: string[] = [];
cleanUrl.searchParams.forEach((_, key) => {
  if (/^utm_/i.test(key)) trackingKeys.push(key);
});
if (trackingKeys.length) {
  trackingKeys.forEach(key => cleanUrl.searchParams.delete(key));
  window.history.replaceState(window.history.state, "", cleanUrl.pathname + cleanUrl.search + cleanUrl.hash);
}

const rootElement = document.getElementById("root")!;
const root = ReactDOM.createRoot(rootElement);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
