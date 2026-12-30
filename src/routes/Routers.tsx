import { Routes, Route, Navigate } from "react-router-dom";
import Home from "../pages/Home";
import Provider from "../pages/Provider";

export default function Routers() {
  return (
    <Routes>
      <Route path="/home" element={<Home />} />
      <Route path="/provider" element={<Provider />} />
      <Route path="*" element={<Navigate to="/home" replace />} />
    </Routes>
  );
}
