import { StrictMode } from "react";

import { BrowserRouter } from "react-router-dom";

import { createRoot } from "react-dom/client";

import "./index.css";
import App from "./App.jsx";

import AuthWrapper from "./auth/AuthWrapper.jsx";
import Context from "./contexts/Context.jsx";

const root = createRoot(document.body);

root.render(
  <StrictMode>
    <Context>
      <BrowserRouter basename="/todos-frontend">
        <AuthWrapper>
          <App />
        </AuthWrapper>
      </BrowserRouter>
    </Context>
  </StrictMode>
);
