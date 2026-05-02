import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import AuthContext from "./Global/AuthContext.jsx";
import { Toaster } from "react-hot-toast";
import { HashRouter } from "react-router-dom";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HashRouter>
      <AuthContext>
        <Toaster position="top-center" reverseOrder={false} />
        <App />
      </AuthContext>
    </HashRouter>
  </StrictMode>,
);
