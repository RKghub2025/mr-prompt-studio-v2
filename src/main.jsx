import "./tests/intelligence-test";
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import "./index.css";
import App from "./App";

import AIProvider from "./features/ai/context/AIProvider";
import WorkflowProvider from "./state/WorkflowProvider";

// Knowledge Engine
import { KnowledgeRepository } from "./features/knowledge";

// Initialize the Knowledge Repository once at application startup
KnowledgeRepository.initialize();

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AIProvider>
        <WorkflowProvider>
          <Toaster position="top-right" />

          <App />
        </WorkflowProvider>
      </AIProvider>
    </BrowserRouter>
  </React.StrictMode>
);