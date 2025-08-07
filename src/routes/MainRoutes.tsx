import React from "react";
import { Routes, Route } from "react-router-dom";
import TicketView from "../pages/TicketView";
import BotView from "../pages/BotView";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/bots" element={<BotView />} />
      <Route path="/tickets" element={<TicketView />} />
    </Routes>
  );
};

export default AppRoutes;
