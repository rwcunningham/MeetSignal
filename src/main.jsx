import React from "react";
import ReactDOM from "react-dom/client";
import "hammerjs";
import "@progress/kendo-theme-default/dist/all.css";
import "./styles/hallway.css";
import App from "./App.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
