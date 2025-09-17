import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import './App.css';
import AppRoutes from "./router/AppRoutes";
import LoginPage from './views/login/page';
import NotFound from './views/404/page';

const App: React.FC = () => {
  return (<Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route index element={<Navigate to="/index" replace />} />
      {AppRoutes}
    <Route path="*" element={<NotFound />} />
  </Routes>);
};

export default App;