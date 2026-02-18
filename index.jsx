import React, { Component, StrictMode } from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

let root;
root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <StrictMode>
    <App />
  </StrictMode>
);
