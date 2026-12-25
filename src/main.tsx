import React from "react";
import { createRoot } from "react-dom/client";
import { Route, Switch } from "wouter";
import { Toaster } from "sonner";
import Home from "./Home";
import Governance from "./Governance";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Switch>
      <Route path="/governance" component={Governance} />
      <Route component={Home} />
    </Switch>
    <Toaster theme="dark" />
  </React.StrictMode>
);
